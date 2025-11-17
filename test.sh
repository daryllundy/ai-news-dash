#!/bin/bash

# AI News Dashboard - Test Suite
# Tests file integrity, Docker build, and application functionality

# Don't exit on error - we want to run all tests
# set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test counters
TESTS_PASSED=0
TESTS_FAILED=0

# Helper functions
print_test() {
    echo -e "${YELLOW}[TEST]${NC} $1"
}

print_pass() {
    echo -e "${GREEN}[PASS]${NC} $1"
    ((TESTS_PASSED++))
}

print_fail() {
    echo -e "${RED}[FAIL]${NC} $1"
    ((TESTS_FAILED++))
}

print_info() {
    echo -e "${YELLOW}[INFO]${NC} $1"
}

# Test 1: Check required files exist
print_test "Checking required files exist..."
REQUIRED_FILES=("index.html" "app.js" "style.css" "Dockerfile" "docker-compose.yml" ".dockerignore")
for file in "${REQUIRED_FILES[@]}"; do
    if [ -f "$file" ]; then
        print_pass "Found $file"
    else
        print_fail "Missing $file"
    fi
done

# Test 2: Validate HTML structure
print_test "Validating HTML structure..."
if grep -q "<!DOCTYPE html>" index.html && \
   grep -q "<html" index.html && \
   grep -q "</html>" index.html && \
   grep -q "<body" index.html && \
   grep -q "</body>" index.html; then
    print_pass "HTML structure is valid"
else
    print_fail "HTML structure is invalid"
fi

# Test 3: Check HTML has required elements
print_test "Checking HTML has required dashboard elements..."
if grep -q "id=\"videoIframe\"" index.html && \
   grep -q "id=\"shortInterestTable\"" index.html && \
   grep -q "id=\"tickerGrid\"" index.html && \
   grep -q "id=\"newsFeed\"" index.html; then
    print_pass "All required dashboard elements present"
else
    print_fail "Missing required dashboard elements"
fi

# Test 4: Check JavaScript has required data structures
print_test "Checking JavaScript has required data structures..."
if grep -q "const stockData" app.js && \
   grep -q "const institutionalActivity" app.js && \
   grep -q "const newsItems" app.js && \
   grep -q "const youtubeChannels" app.js; then
    print_pass "All required data structures present"
else
    print_fail "Missing required data structures in app.js"
fi

# Test 5: Check JavaScript has required functions
print_test "Checking JavaScript has required functions..."
if grep -q "function renderShortInterestTable" app.js && \
   grep -q "function renderTickerGrid" app.js && \
   grep -q "function renderNewsFeed" app.js && \
   grep -q "function formatNumber" app.js; then
    print_pass "All required functions present"
else
    print_fail "Missing required functions in app.js"
fi

# Test 6: Check CSS file is not empty
print_test "Checking CSS file..."
if [ -s "style.css" ]; then
    LINES=$(wc -l < style.css)
    if [ "$LINES" -gt 100 ]; then
        print_pass "CSS file has $LINES lines"
    else
        print_fail "CSS file seems too small ($LINES lines)"
    fi
else
    print_fail "CSS file is empty"
fi

# Test 7: Check Dockerfile
print_test "Validating Dockerfile..."
if grep -q "FROM nginx:alpine" Dockerfile && \
   grep -q "COPY index.html" Dockerfile && \
   grep -q "COPY app.js" Dockerfile && \
   grep -q "COPY style.css" Dockerfile; then
    print_pass "Dockerfile is properly configured"
else
    print_fail "Dockerfile is missing required COPY commands"
fi

# Test 8: Check docker-compose.yml
print_test "Validating docker-compose.yml..."
if grep -q "services:" docker-compose.yml && \
   grep -q "build:" docker-compose.yml && \
   grep -q "ports:" docker-compose.yml; then
    print_pass "docker-compose.yml is properly configured"
else
    print_fail "docker-compose.yml is invalid"
fi

# Test 9: Check for YouTube embed fix
print_test "Checking YouTube embed configuration..."
if grep -q "youtube.com/embed/@" index.html && \
   grep -q "rel=0" index.html; then
    print_pass "YouTube embed is properly configured"
else
    print_fail "YouTube embed may not be configured correctly"
fi

# Test 10: Check stockData has all 6 stocks
print_test "Checking stockData has all required stocks..."
REQUIRED_STOCKS=("NVDA" "MSFT" "GOOGL" "META" "AMD" "PLTR")
MISSING_STOCKS=0
for stock in "${REQUIRED_STOCKS[@]}"; do
    if grep -q "symbol: '$stock'" app.js || grep -q "symbol: \"$stock\"" app.js; then
        : # Stock found, do nothing
    else
        print_fail "Missing stock: $stock"
        MISSING_STOCKS=$((MISSING_STOCKS + 1))
    fi
done

if [ $MISSING_STOCKS -eq 0 ]; then
    print_pass "All 6 required stocks are present"
fi

# Test 11: Docker build test (optional - only if Docker is available)
print_test "Testing Docker build..."
if command -v docker &> /dev/null; then
    print_info "Docker is available, testing build..."

    # Clean up any existing build
    docker rmi ai-news-dash-test 2>/dev/null || true

    if docker build -t ai-news-dash-test . >/dev/null 2>&1; then
        print_pass "Docker image builds successfully"

        # Test 12: Docker container test
        print_test "Testing Docker container..."

        # Stop and remove any existing test container
        docker stop ai-news-dash-test-container 2>/dev/null || true
        docker rm ai-news-dash-test-container 2>/dev/null || true

        # Start container
        if docker run -d -p 8081:80 --name ai-news-dash-test-container ai-news-dash-test >/dev/null 2>&1; then
            sleep 5  # Wait for container to start (increased from 2 to 5)

            # Test if we can reach the container
            if command -v curl &> /dev/null; then
                # Try multiple times with exponential backoff
                RETRIES=3
                SUCCESS=0
                for i in $(seq 1 $RETRIES); do
                    if curl -f -s http://localhost:8081 >/dev/null 2>&1; then
                        SUCCESS=1
                        break
                    fi
                    sleep 2
                done

                if [ $SUCCESS -eq 1 ]; then
                    print_pass "Docker container serves content successfully"
                else
                    print_fail "Docker container is not serving content"
                fi
            else
                print_info "curl not available, skipping HTTP test"
                print_pass "Docker container started successfully"
            fi

            # Cleanup
            docker stop ai-news-dash-test-container >/dev/null 2>&1
            docker rm ai-news-dash-test-container >/dev/null 2>&1
        else
            print_fail "Docker container failed to start"
        fi

        # Cleanup test image
        docker rmi ai-news-dash-test >/dev/null 2>&1
    else
        print_fail "Docker image failed to build"
    fi
else
    print_info "Docker not available, skipping Docker tests"
fi

# Summary
echo ""
echo "=========================================="
echo "           TEST SUMMARY"
echo "=========================================="
echo -e "Tests Passed: ${GREEN}${TESTS_PASSED}${NC}"
echo -e "Tests Failed: ${RED}${TESTS_FAILED}${NC}"
echo "=========================================="

if [ $TESTS_FAILED -eq 0 ]; then
    echo -e "${GREEN}✓ All tests passed!${NC}"
    exit 0
else
    echo -e "${RED}✗ Some tests failed${NC}"
    exit 1
fi
