"""Backend API Testing for Vanda Vale | Solicitadora"""
import requests
import sys
from datetime import datetime, timedelta

class BackendAPITester:
    def __init__(self, base_url="https://legal-services-pt.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def run_test(self, name, method, endpoint, expected_status, data=None, params=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, params=params, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    return success, response.json()
                except:
                    return success, response.text
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"   Response: {response.text[:200]}")
                self.failed_tests.append({
                    "test": name,
                    "expected": expected_status,
                    "actual": response.status_code,
                    "endpoint": endpoint
                })
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            self.failed_tests.append({
                "test": name,
                "error": str(e),
                "endpoint": endpoint
            })
            return False, {}

    def test_root(self):
        """Test root endpoint"""
        return self.run_test("Root API", "GET", "", 200)

    def test_booking_valid(self):
        """Test booking with valid data"""
        future_date = (datetime.now() + timedelta(days=7)).strftime("%Y-%m-%d")
        success, response = self.run_test(
            "Create Booking (Valid)",
            "POST",
            "bookings",
            200,
            data={
                "name": "João Silva",
                "email": "vandavale10333@gmail.com",  # Test mode email
                "phone": "912345678",
                "type": "presencial",
                "date": future_date,
                "time": "10:00",
                "subject": "Compra de imóvel",
                "message": "Gostaria de marcar uma consulta",
                "consent": True
            }
        )
        if success and response.get("success"):
            print(f"   Booking ID: {response.get('id')}")
            print(f"   Email sent: {response.get('email_sent')}")
        return success

    def test_booking_past_date(self):
        """Test booking with past date (should fail)"""
        past_date = (datetime.now() - timedelta(days=1)).strftime("%Y-%m-%d")
        return self.run_test(
            "Create Booking (Past Date - should fail)",
            "POST",
            "bookings",
            422,
            data={
                "name": "João Silva",
                "email": "test@example.com",
                "phone": "912345678",
                "type": "online",
                "date": past_date,
                "time": "10:00",
                "subject": "Consulta",
                "consent": True
            }
        )

    def test_booking_invalid_phone(self):
        """Test booking with invalid phone"""
        future_date = (datetime.now() + timedelta(days=7)).strftime("%Y-%m-%d")
        return self.run_test(
            "Create Booking (Invalid Phone - should fail)",
            "POST",
            "bookings",
            422,
            data={
                "name": "João Silva",
                "email": "test@example.com",
                "phone": "123",  # Too short
                "type": "telefonica",
                "date": future_date,
                "time": "10:00",
                "subject": "Consulta",
                "consent": True
            }
        )

    def test_booking_invalid_type(self):
        """Test booking with invalid type"""
        future_date = (datetime.now() + timedelta(days=7)).strftime("%Y-%m-%d")
        return self.run_test(
            "Create Booking (Invalid Type - should fail)",
            "POST",
            "bookings",
            422,
            data={
                "name": "João Silva",
                "email": "test@example.com",
                "phone": "912345678",
                "type": "invalid_type",
                "date": future_date,
                "time": "10:00",
                "subject": "Consulta",
                "consent": True
            }
        )

    def test_contact(self):
        """Test contact form"""
        success, response = self.run_test(
            "Create Contact",
            "POST",
            "contact",
            200,
            data={
                "name": "Maria Santos",
                "email": "maria@example.com",
                "phone": "939088952",
                "subject": "Informação sobre serviços",
                "message": "Gostaria de saber mais sobre os vossos serviços de registo predial.",
                "consent": True
            }
        )
        if success and response.get("success"):
            print(f"   Contact ID: {response.get('id')}")
        return success

    def test_newsletter_subscribe(self):
        """Test newsletter subscription"""
        timestamp = datetime.now().strftime("%Y%m%d%H%M%S")
        success, response = self.run_test(
            "Newsletter Subscribe",
            "POST",
            "newsletter",
            200,
            data={
                "email": f"test{timestamp}@example.com"
            }
        )
        if success and response.get("success"):
            print(f"   Message: {response.get('message')}")
        return success

    def test_newsletter_duplicate(self):
        """Test newsletter duplicate subscription"""
        # Subscribe first
        email = f"duplicate{datetime.now().strftime('%Y%m%d%H%M%S')}@example.com"
        self.run_test(
            "Newsletter Subscribe (First)",
            "POST",
            "newsletter",
            200,
            data={"email": email}
        )
        
        # Try to subscribe again
        success, response = self.run_test(
            "Newsletter Subscribe (Duplicate)",
            "POST",
            "newsletter",
            200,
            data={"email": email}
        )
        if success and "já está subscrito" in response.get("message", ""):
            print("   ✓ Duplicate detection working")
        return success

    def test_guides_list(self):
        """Test guides listing"""
        success, response = self.run_test(
            "List Guides",
            "GET",
            "guides",
            200
        )
        if success:
            guides = response.get("guides", [])
            print(f"   Found {len(guides)} guides")
            if len(guides) == 5:
                print("   ✓ Expected 5 guides found")
            for guide in guides:
                print(f"   - {guide.get('slug')}: {guide.get('title')}")
        return success

    def test_guide_lead_and_download(self):
        """Test guide lead capture and download"""
        # First, create a lead
        success, response = self.run_test(
            "Create Guide Lead",
            "POST",
            "guides/lead",
            200,
            data={
                "name": "Pedro Costa",
                "email": "pedro@example.com",
                "phone": "912345678",
                "guide_slug": "guia-compra-venda-imoveis",
                "consent": True
            }
        )
        
        if not success:
            return False
            
        download_url = response.get("download_url")
        lead_id = response.get("lead_id")
        print(f"   Lead ID: {lead_id}")
        print(f"   Download URL: {download_url}")
        
        # Now test the download with lead
        if download_url:
            # Extract the path from download_url
            path = download_url.replace("/api/", "")
            success2, _ = self.run_test(
                "Download Guide (with lead)",
                "GET",
                path,
                200
            )
            return success2
        
        return success

    def test_guide_download_without_lead(self):
        """Test guide download without lead (should fail)"""
        return self.run_test(
            "Download Guide (without lead - should fail)",
            "GET",
            "guides/guia-compra-venda-imoveis/download",
            403
        )

    def test_chatbot(self):
        """Test chatbot endpoint"""
        success, response = self.run_test(
            "Chatbot Message",
            "POST",
            "chat",
            200,
            data={
                "session_id": f"test-{datetime.now().strftime('%Y%m%d%H%M%S')}",
                "message": "Olá, preciso de ajuda com compra de imóvel"
            }
        )
        if success:
            reply = response.get("reply", "")
            print(f"   Reply: {reply[:100]}...")
            if "não está disponível" in reply or len(reply) > 0:
                print("   ✓ Chatbot responded (fallback or actual response)")
        return success

def main():
    print("=" * 70)
    print("BACKEND API TESTING - Vanda Vale | Solicitadora")
    print("=" * 70)
    
    tester = BackendAPITester()
    
    # Run all tests
    print("\n📋 BASIC TESTS")
    tester.test_root()
    
    print("\n📋 BOOKING TESTS")
    tester.test_booking_valid()
    tester.test_booking_past_date()
    tester.test_booking_invalid_phone()
    tester.test_booking_invalid_type()
    
    print("\n📋 CONTACT & NEWSLETTER TESTS")
    tester.test_contact()
    tester.test_newsletter_subscribe()
    tester.test_newsletter_duplicate()
    
    print("\n📋 GUIDES TESTS")
    tester.test_guides_list()
    tester.test_guide_lead_and_download()
    tester.test_guide_download_without_lead()
    
    print("\n📋 CHATBOT TESTS")
    tester.test_chatbot()
    
    # Print summary
    print("\n" + "=" * 70)
    print(f"📊 RESULTS: {tester.tests_passed}/{tester.tests_run} tests passed")
    print("=" * 70)
    
    if tester.failed_tests:
        print("\n❌ FAILED TESTS:")
        for fail in tester.failed_tests:
            error_msg = fail.get('error', f"Expected {fail.get('expected')}, got {fail.get('actual')}")
            print(f"  - {fail.get('test')}: {error_msg} ({fail.get('endpoint')})")
    
    return 0 if tester.tests_passed == tester.tests_run else 1

if __name__ == "__main__":
    sys.exit(main())
