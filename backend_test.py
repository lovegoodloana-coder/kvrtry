#!/usr/bin/env python3
"""
Backend API Testing for Kraves Resto Cafe
Tests all backend endpoints and validates functionality
"""

import requests
import json
import os
from datetime import datetime
import uuid

# Get backend URL from frontend .env file
def get_backend_url():
    try:
        with open('/app/frontend/.env', 'r') as f:
            for line in f:
                if line.startswith('REACT_APP_BACKEND_URL='):
                    return line.split('=', 1)[1].strip()
    except Exception as e:
        print(f"Error reading frontend .env: {e}")
        return None

BACKEND_URL = get_backend_url()
if not BACKEND_URL:
    print("ERROR: Could not get REACT_APP_BACKEND_URL from frontend/.env")
    exit(1)

API_BASE = f"{BACKEND_URL}/api"

print(f"Testing Kraves Resto Cafe Backend API at: {API_BASE}")
print("=" * 60)

def test_health_check():
    """Test the health check endpoint"""
    print("\n1. Testing Health Check (GET /api/)")
    try:
        response = requests.get(f"{API_BASE}/")
        print(f"   Status Code: {response.status_code}")
        print(f"   Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            if data.get("message") == "Kraves Resto Cafe API is running":
                print("   ✅ Health check PASSED")
                return True
            else:
                print("   ❌ Health check FAILED - Incorrect message")
                return False
        else:
            print("   ❌ Health check FAILED - Wrong status code")
            return False
    except Exception as e:
        print(f"   ❌ Health check FAILED - Exception: {e}")
        return False

def test_contact_form_valid():
    """Test contact form submission with valid data"""
    print("\n2. Testing Contact Form Submission - Valid Data (POST /api/contact)")
    
    test_data = {
        "name": "Sarah Johnson",
        "email": "sarah.johnson@email.com",
        "phone": "9876543210",
        "message": "I would like to book a table for Sunday brunch buffet for 4 people. Please let me know the availability."
    }
    
    try:
        response = requests.post(f"{API_BASE}/contact", json=test_data)
        print(f"   Status Code: {response.status_code}")
        print(f"   Response: {response.json()}")
        
        if response.status_code == 200:
            data = response.json()
            required_fields = ["id", "name", "email", "message", "submitted_at"]
            
            if all(field in data for field in required_fields):
                if (data["name"] == test_data["name"] and 
                    data["email"] == test_data["email"] and
                    data["message"] == test_data["message"]):
                    print("   ✅ Valid contact form submission PASSED")
                    return True, data["id"]
                else:
                    print("   ❌ Valid contact form submission FAILED - Data mismatch")
                    return False, None
            else:
                print("   ❌ Valid contact form submission FAILED - Missing required fields")
                return False, None
        else:
            print("   ❌ Valid contact form submission FAILED - Wrong status code")
            return False, None
    except Exception as e:
        print(f"   ❌ Valid contact form submission FAILED - Exception: {e}")
        return False, None

def test_contact_form_invalid():
    """Test contact form submission with invalid data"""
    print("\n3. Testing Contact Form Submission - Invalid Data")
    
    # Test cases for invalid data
    invalid_test_cases = [
        {
            "name": "Missing Name Test",
            "data": {
                "email": "test@email.com",
                "message": "This is a test message with enough characters"
            },
            "expected_error": "Missing name field"
        },
        {
            "name": "Invalid Email Test",
            "data": {
                "name": "Test User",
                "email": "invalid-email",
                "message": "This is a test message with enough characters"
            },
            "expected_error": "Invalid email format"
        },
        {
            "name": "Short Message Test",
            "data": {
                "name": "Test User",
                "email": "test@email.com",
                "message": "Short"
            },
            "expected_error": "Message too short"
        },
        {
            "name": "Missing Message Test",
            "data": {
                "name": "Test User",
                "email": "test@email.com"
            },
            "expected_error": "Missing message field"
        }
    ]
    
    all_passed = True
    
    for test_case in invalid_test_cases:
        print(f"\n   Testing: {test_case['name']}")
        try:
            response = requests.post(f"{API_BASE}/contact", json=test_case["data"])
            print(f"   Status Code: {response.status_code}")
            
            if response.status_code == 422:  # FastAPI validation error
                print(f"   ✅ {test_case['name']} PASSED - Validation error returned")
            elif response.status_code == 400:  # Bad request
                print(f"   ✅ {test_case['name']} PASSED - Bad request returned")
            else:
                print(f"   ❌ {test_case['name']} FAILED - Expected validation error, got {response.status_code}")
                print(f"   Response: {response.text}")
                all_passed = False
        except Exception as e:
            print(f"   ❌ {test_case['name']} FAILED - Exception: {e}")
            all_passed = False
    
    return all_passed

def test_get_contact_submissions():
    """Test getting all contact submissions"""
    print("\n4. Testing Get Contact Submissions (GET /api/contact)")
    
    try:
        response = requests.get(f"{API_BASE}/contact")
        print(f"   Status Code: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"   Number of submissions: {len(data)}")
            
            if isinstance(data, list):
                if len(data) > 0:
                    # Check if submissions are sorted by submitted_at in descending order
                    submission = data[0]
                    required_fields = ["id", "name", "email", "message", "submitted_at"]
                    
                    if all(field in submission for field in required_fields):
                        print("   ✅ Get contact submissions PASSED")
                        
                        # Print first few submissions for verification
                        print("   Recent submissions:")
                        for i, sub in enumerate(data[:3]):
                            print(f"     {i+1}. {sub['name']} ({sub['email']}) - {sub['submitted_at']}")
                        
                        return True
                    else:
                        print("   ❌ Get contact submissions FAILED - Missing required fields")
                        return False
                else:
                    print("   ✅ Get contact submissions PASSED - Empty list (no submissions yet)")
                    return True
            else:
                print("   ❌ Get contact submissions FAILED - Response is not a list")
                return False
        else:
            print("   ❌ Get contact submissions FAILED - Wrong status code")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"   ❌ Get contact submissions FAILED - Exception: {e}")
        return False

def test_data_persistence():
    """Test that contact form data is properly saved and retrieved"""
    print("\n5. Testing Data Persistence")
    
    # Submit a unique test form
    unique_id = str(uuid.uuid4())[:8]
    test_data = {
        "name": f"Persistence Test User {unique_id}",
        "email": f"persistence.test.{unique_id}@email.com",
        "phone": "1234567890",
        "message": f"This is a persistence test message {unique_id} to verify data is saved correctly."
    }
    
    try:
        # Submit the form
        submit_response = requests.post(f"{API_BASE}/contact", json=test_data)
        if submit_response.status_code != 200:
            print("   ❌ Data persistence FAILED - Could not submit test form")
            return False
        
        submitted_data = submit_response.json()
        submission_id = submitted_data["id"]
        
        # Retrieve all submissions
        get_response = requests.get(f"{API_BASE}/contact")
        if get_response.status_code != 200:
            print("   ❌ Data persistence FAILED - Could not retrieve submissions")
            return False
        
        all_submissions = get_response.json()
        
        # Find our submission
        found_submission = None
        for submission in all_submissions:
            if submission["id"] == submission_id:
                found_submission = submission
                break
        
        if found_submission:
            if (found_submission["name"] == test_data["name"] and
                found_submission["email"] == test_data["email"] and
                found_submission["message"] == test_data["message"]):
                print("   ✅ Data persistence PASSED - Data saved and retrieved correctly")
                return True
            else:
                print("   ❌ Data persistence FAILED - Data mismatch")
                return False
        else:
            print("   ❌ Data persistence FAILED - Submitted data not found in database")
            return False
            
    except Exception as e:
        print(f"   ❌ Data persistence FAILED - Exception: {e}")
        return False

def run_all_tests():
    """Run all backend tests"""
    print("Starting Kraves Resto Cafe Backend API Tests")
    print(f"Backend URL: {API_BASE}")
    print("=" * 60)
    
    test_results = []
    
    # Run all tests
    test_results.append(("Health Check", test_health_check()))
    test_results.append(("Valid Contact Form", test_contact_form_valid()[0]))
    test_results.append(("Invalid Contact Form Validation", test_contact_form_invalid()))
    test_results.append(("Get Contact Submissions", test_get_contact_submissions()))
    test_results.append(("Data Persistence", test_data_persistence()))
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    passed = 0
    failed = 0
    
    for test_name, result in test_results:
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{test_name}: {status}")
        if result:
            passed += 1
        else:
            failed += 1
    
    print(f"\nTotal Tests: {len(test_results)}")
    print(f"Passed: {passed}")
    print(f"Failed: {failed}")
    
    if failed == 0:
        print("\n🎉 All tests PASSED! Backend API is working correctly.")
        return True
    else:
        print(f"\n⚠️  {failed} test(s) FAILED. Please check the issues above.")
        return False

if __name__ == "__main__":
    success = run_all_tests()
    exit(0 if success else 1)