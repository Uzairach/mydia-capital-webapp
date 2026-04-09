import requests
import sys
import json
from datetime import datetime

class MydiaCapitalAPITester:
    def __init__(self, base_url="https://mydia-capital.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.test_results = []
        self.session = requests.Session()
        self.admin_cookies = None

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None, use_session=False):
        """Run a single API test"""
        url = f"{self.api_url}/{endpoint}"
        if headers is None:
            headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            # Use session for admin tests to maintain cookies
            client = self.session if use_session else requests
            
            if method == 'GET':
                response = client.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = client.post(url, json=data, headers=headers, timeout=10)
            elif method == 'PUT':
                response = client.put(url, json=data, headers=headers, timeout=10)
            elif method == 'DELETE':
                response = client.delete(url, headers=headers, timeout=10)
            elif method == 'PATCH':
                response = client.patch(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            
            result = {
                "test_name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": response.status_code,
                "success": success,
                "response_data": None,
                "error": None
            }

            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    result["response_data"] = response.json()
                    print(f"   Response: {json.dumps(result['response_data'], indent=2)}")
                except:
                    result["response_data"] = response.text
                    print(f"   Response: {response.text}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    result["error"] = error_data
                    print(f"   Error: {json.dumps(error_data, indent=2)}")
                except:
                    result["error"] = response.text
                    print(f"   Error: {response.text}")

            self.test_results.append(result)
            return success, result["response_data"] if success else result["error"]

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            result = {
                "test_name": name,
                "method": method,
                "endpoint": endpoint,
                "expected_status": expected_status,
                "actual_status": "ERROR",
                "success": False,
                "response_data": None,
                "error": str(e)
            }
            self.test_results.append(result)
            return False, str(e)

    def test_root_endpoint(self):
        """Test the root API endpoint"""
        return self.run_test(
            "Root API Endpoint",
            "GET",
            "",
            200
        )

    def test_contact_form_submission(self):
        """Test contact form submission"""
        test_contact_data = {
            "name": "Test User",
            "email": "test@example.com",
            "phone": "(555) 123-4567",
            "subject": "Test Inquiry",
            "message": "This is a test message from the automated testing system.",
            "service_interest": "general"
        }
        
        return self.run_test(
            "Contact Form Submission",
            "POST",
            "contact",
            200,
            data=test_contact_data
        )

    def test_contact_form_validation(self):
        """Test contact form validation with missing required fields"""
        invalid_data = {
            "name": "",  # Missing required field
            "email": "invalid-email",  # Invalid email format
            "subject": "",  # Missing required field
            "message": ""  # Missing required field
        }
        
        return self.run_test(
            "Contact Form Validation",
            "POST",
            "contact",
            422,  # Expecting validation error
            data=invalid_data
        )

    def test_admin_login(self):
        """Test admin login functionality"""
        login_data = {
            "email": "admin@mydiacapital.com",
            "password": "Admin123!"
        }
        
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "auth/login",
            200,
            data=login_data,
            use_session=True
        )
        
        if success:
            # Store cookies for subsequent admin tests
            self.admin_cookies = self.session.cookies
            print(f"   Admin login successful, user: {response.get('user', {}).get('email')}")
        
        return success, response

    def test_admin_me(self):
        """Test getting current admin user"""
        return self.run_test(
            "Admin Me Endpoint",
            "GET",
            "auth/me",
            200,
            use_session=True
        )

    def test_admin_dashboard(self):
        """Test admin dashboard stats"""
        return self.run_test(
            "Admin Dashboard Stats",
            "GET",
            "admin/dashboard",
            200,
            use_session=True
        )

    def test_admin_leads_list(self):
        """Test getting admin leads list"""
        return self.run_test(
            "Admin Leads List",
            "GET",
            "admin/leads",
            200,
            use_session=True
        )

    def test_admin_settings_get(self):
        """Test getting admin settings"""
        return self.run_test(
            "Admin Settings Get",
            "GET",
            "admin/settings",
            200,
            use_session=True
        )

    def test_admin_settings_update(self):
        """Test updating admin settings"""
        settings_data = {
            "company_name": "Mydia Capital Test",
            "phone": "(555) 123-4567",
            "email": "test@mydiacapital.com",
            "address": "Test Address, Houston, TX",
            "office_hours": "Monday – Friday, 9:00 AM – 5:00 PM CST",
            "footer_text": "Test footer text",
            "legal_disclaimer": "Test disclaimer",
            "linkedin_url": "",
            "twitter_url": "",
            "facebook_url": ""
        }
        
        return self.run_test(
            "Admin Settings Update",
            "PUT",
            "admin/settings",
            200,
            data=settings_data,
            use_session=True
        )

    def test_admin_content_get(self):
        """Test getting admin content"""
        return self.run_test(
            "Admin Content Get",
            "GET",
            "admin/content",
            200,
            use_session=True
        )

    def test_admin_content_update(self):
        """Test updating admin content"""
        content_data = {
            "hero_heading": "Test Hero Heading",
            "hero_subheading": "Test hero subheading",
            "hero_cta_text": "Test CTA",
            "about_summary": "Test about summary",
            "loan_services_summary": "Test loan services summary",
            "foreign_investor_summary": "Test foreign investor summary",
            "contact_intro": "Test contact intro",
            "footer_tagline": "Test footer tagline",
            "disclaimer_text": "Test disclaimer"
        }
        
        return self.run_test(
            "Admin Content Update",
            "PUT",
            "admin/content",
            200,
            data=content_data,
            use_session=True
        )

    def test_public_settings(self):
        """Test public settings endpoint"""
        return self.run_test(
            "Public Settings",
            "GET",
            "settings/public",
            200
        )

    def test_public_content(self):
        """Test public content endpoint"""
        return self.run_test(
            "Public Content",
            "GET",
            "content/public",
            200
        )

    def test_admin_logout(self):
        """Test admin logout"""
        return self.run_test(
            "Admin Logout",
            "POST",
            "auth/logout",
            200,
            use_session=True
        )

    def test_unauthorized_admin_access(self):
        """Test that admin endpoints require authentication"""
        # Create a new session without login
        temp_session = requests.Session()
        
        response = temp_session.get(f"{self.api_url}/admin/dashboard", timeout=10)
        
        self.tests_run += 1
        success = response.status_code == 401
        
        if success:
            self.tests_passed += 1
            print(f"\n🔍 Testing Unauthorized Admin Access...")
            print(f"✅ Passed - Status: {response.status_code} (correctly blocked)")
        else:
            print(f"\n🔍 Testing Unauthorized Admin Access...")
            print(f"❌ Failed - Expected 401, got {response.status_code}")
        
    def test_invalid_endpoint(self):
        """Test invalid endpoint returns 404"""
        return self.run_test(
            "Invalid Endpoint",
            "GET",
            "nonexistent",
            404
        )

    def print_summary(self):
        """Print test summary"""
        print(f"\n{'='*60}")
        print(f"📊 TEST SUMMARY")
        print(f"{'='*60}")
        print(f"Tests Run: {self.tests_run}")
        print(f"Tests Passed: {self.tests_passed}")
        print(f"Tests Failed: {self.tests_run - self.tests_passed}")
        print(f"Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")
        
        if self.tests_passed < self.tests_run:
            print(f"\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result["success"]:
                    print(f"   - {result['test_name']}: {result['actual_status']} (expected {result['expected_status']})")
                    if result["error"]:
                        print(f"     Error: {result['error']}")

        return self.tests_passed == self.tests_run

def main():
    print("🚀 Starting Mydia Capital API Tests...")
    print(f"Testing against: https://mydia-capital.preview.emergentagent.com/api")
    
    tester = MydiaCapitalAPITester()
    
    # Run public API tests first
    public_tests = [
        tester.test_root_endpoint,
        tester.test_contact_form_submission,
        tester.test_contact_form_validation,
        tester.test_public_settings,
        tester.test_public_content,
        tester.test_invalid_endpoint
    ]
    
    print("\n" + "="*60)
    print("🌐 TESTING PUBLIC ENDPOINTS")
    print("="*60)
    
    for test in public_tests:
        test()
    
    # Test unauthorized access to admin endpoints
    print("\n" + "="*60)
    print("🔒 TESTING UNAUTHORIZED ACCESS")
    print("="*60)
    
    tester.test_unauthorized_admin_access()
    
    # Run admin tests (requires login)
    print("\n" + "="*60)
    print("👑 TESTING ADMIN ENDPOINTS")
    print("="*60)
    
    admin_tests = [
        tester.test_admin_login,
        tester.test_admin_me,
        tester.test_admin_dashboard,
        tester.test_admin_leads_list,
        tester.test_admin_settings_get,
        tester.test_admin_settings_update,
        tester.test_admin_content_get,
        tester.test_admin_content_update,
        tester.test_admin_logout
    ]
    
    for test in admin_tests:
        test()
    
    # Print summary and return exit code
    all_passed = tester.print_summary()
    return 0 if all_passed else 1

if __name__ == "__main__":
    sys.exit(main())