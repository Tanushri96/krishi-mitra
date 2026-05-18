#!/usr/bin/env python3
"""
Test script to verify KrishiMitra application functionality
"""

import requests
import json
import time
import sys

BASE_URL = "http://localhost:8000"
FRONTEND_URL = "http://localhost:3000"

def test_api_health():
    """Test API health endpoint"""
    print("Testing API health...")
    try:
        response = requests.get(f"{BASE_URL}/health", timeout=5)
        if response.status_code == 200:
            print("✅ API health check passed")
            return True
        else:
            print(f"❌ API health check failed: {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"❌ API health check error: {e}")
        return False

def test_api_docs():
    """Test API documentation endpoint"""
    print("Testing API documentation...")
    try:
        response = requests.get(f"{BASE_URL}/docs", timeout=5)
        if response.status_code == 200:
            print("✅ API documentation available")
            return True
        else:
            print(f"❌ API documentation not available: {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"❌ API documentation error: {e}")
        return False

def test_auth_endpoints():
    """Test authentication endpoints"""
    print("Testing authentication endpoints...")
    
    # Test login with sample credentials
    login_data = {
        "email": "farmer1@example.com",
        "password": "password123"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/api/auth/login",
            json=login_data,
            timeout=5
        )
        
        if response.status_code == 200:
            data = response.json()
            if "access_token" in data:
                print("✅ Authentication test passed")
                return data["access_token"]
            else:
                print("❌ No access token in response")
                return None
        else:
            print(f"❌ Authentication failed: {response.status_code}")
            print(f"Response: {response.text}")
            return None
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Authentication error: {e}")
        return None

def test_chat_api(token):
    """Test chat API endpoints"""
    print("Testing chat API...")
    
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    # Test getting chat sessions
    try:
        response = requests.get(
            f"{BASE_URL}/api/chat/sessions",
            headers=headers,
            timeout=5
        )
        
        if response.status_code == 200:
            sessions = response.json()
            print(f"✅ Chat sessions retrieved: {len(sessions)} sessions")
            
            # Test sending a chat message
            chat_data = {
                "message": "What fertilizer for rice crop?",
                "context": {
                    "crop_type": "rice",
                    "soil_type": "red",
                    "location": "Mysore, Karnataka"
                }
            }
            
            response = requests.post(
                f"{BASE_URL}/api/chat/message",
                headers=headers,
                json=chat_data,
                timeout=10
            )
            
            if response.status_code == 200:
                chat_response = response.json()
                print("✅ Chat message sent successfully")
                print(f"   Response: {chat_response['message'][:100]}...")
                return True
            else:
                print(f"❌ Chat message failed: {response.status_code}")
                print(f"Response: {response.text}")
                return False
                
        else:
            print(f"❌ Chat sessions failed: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Chat API error: {e}")
        return False

def test_weather_api(token):
    """Test weather API endpoints"""
    print("Testing weather API...")
    
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.get(
            f"{BASE_URL}/api/weather/current?location=Mysore",
            headers=headers,
            timeout=5
        )
        
        if response.status_code == 200:
            weather_data = response.json()
            print("✅ Weather API test passed")
            print(f"   Location: {weather_data.get('location', 'N/A')}")
            print(f"   Temperature: {weather_data.get('temperature', 'N/A')}°C")
            return True
        else:
            print(f"❌ Weather API failed: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Weather API error: {e}")
        return False

def test_market_api(token):
    """Test market API endpoints"""
    print("Testing market API...")
    
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json"
    }
    
    try:
        response = requests.get(
            f"{BASE_URL}/api/market/prices?crop=rice",
            headers=headers,
            timeout=5
        )
        
        if response.status_code == 200:
            market_data = response.json()
            print("✅ Market API test passed")
            print(f"   Found {len(market_data)} price records")
            return True
        else:
            print(f"❌ Market API failed: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"❌ Market API error: {e}")
        return False

def test_frontend():
    """Test frontend accessibility"""
    print("Testing frontend...")
    
    try:
        response = requests.get(FRONTEND_URL, timeout=5)
        if response.status_code == 200:
            print("✅ Frontend is accessible")
            return True
        else:
            print(f"❌ Frontend not accessible: {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"❌ Frontend error: {e}")
        return False

def main():
    """Main test function"""
    print("=" * 50)
    print("KrishiMitra Application Test Suite")
    print("=" * 50)
    print()
    
    # Wait for services to start
    print("Waiting for services to start (10 seconds)...")
    time.sleep(10)
    
    tests_passed = 0
    total_tests = 0
    
    # Test 1: API Health
    total_tests += 1
    if test_api_health():
        tests_passed += 1
    
    # Test 2: API Documentation
    total_tests += 1
    if test_api_docs():
        tests_passed += 1
    
    # Test 3: Authentication
    total_tests += 1
    token = test_auth_endpoints()
    if token:
        tests_passed += 1
        
        # Test 4: Chat API
        total_tests += 1
        if test_chat_api(token):
            tests_passed += 1
        
        # Test 5: Weather API
        total_tests += 1
        if test_weather_api(token):
            tests_passed += 1
        
        # Test 6: Market API
        total_tests += 1
        if test_market_api(token):
            tests_passed += 1
    
    # Test 7: Frontend
    total_tests += 1
    if test_frontend():
        tests_passed += 1
    
    print()
    print("=" * 50)
    print("Test Results Summary")
    print("=" * 50)
    print(f"Tests Passed: {tests_passed}/{total_tests}")
    
    if tests_passed == total_tests:
        print("✅ All tests passed! Application is working correctly.")
        print()
        print("Application URLs:")
        print(f"Frontend: {FRONTEND_URL}")
        print(f"Backend API: {BASE_URL}")
        print(f"API Documentation: {BASE_URL}/docs")
        print()
        print("Default credentials:")
        print("Email: farmer1@example.com")
        print("Password: password123")
    else:
        print("⚠️ Some tests failed. Check the logs above for details.")
        sys.exit(1)

if __name__ == "__main__":
    main()