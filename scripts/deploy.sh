#!/bin/bash

# Smart City Management System - Quick Deploy Script
# Usage: bash scripts/deploy.sh

set -e

echo "================================"
echo "Smart City Management System"
echo "Quick Deployment Script"
echo "================================"
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Step 1: Check prerequisites
echo -e "${YELLOW}Step 1: Checking prerequisites...${NC}"

if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed. Please install from https://nodejs.org${NC}"
    exit 1
fi

if ! command -v git &> /dev/null; then
    echo -e "${RED}❌ Git is not installed. Please install from https://git-scm.com${NC}"
    exit 1
fi

NODE_VERSION=$(node -v)
echo -e "${GREEN}✓ Node.js ${NODE_VERSION} installed${NC}"

# Step 2: Install dependencies
echo ""
echo -e "${YELLOW}Step 2: Installing dependencies...${NC}"
pnpm install
echo -e "${GREEN}✓ Dependencies installed${NC}"

# Step 3: Build the project
echo ""
echo -e "${YELLOW}Step 3: Building project...${NC}"
pnpm run build
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Build successful${NC}"
else
    echo -e "${RED}❌ Build failed${NC}"
    exit 1
fi

# Step 4: Run linting
echo ""
echo -e "${YELLOW}Step 4: Running linting checks...${NC}"
pnpm run lint || echo -e "${YELLOW}⚠ Some lint warnings found${NC}"

# Step 5: Prompt for deployment method
echo ""
echo -e "${YELLOW}Step 5: Select deployment method${NC}"
echo ""
echo "1. Vercel (Recommended)"
echo "2. Netlify"
echo "3. Docker"
echo "4. Manual (Build files ready)"
echo ""
read -p "Choose option (1-4): " choice

case $choice in
    1)
        echo ""
        echo -e "${YELLOW}Deploying to Vercel...${NC}"
        if ! command -v vercel &> /dev/null; then
            echo -e "${YELLOW}Installing Vercel CLI...${NC}"
            npm install -g vercel
        fi
        vercel
        ;;
    2)
        echo ""
        echo -e "${YELLOW}Deploying to Netlify...${NC}"
        if ! command -v netlify &> /dev/null; then
            echo -e "${YELLOW}Installing Netlify CLI...${NC}"
            npm install -g netlify-cli
        fi
        netlify deploy --prod --dir=.next
        ;;
    3)
        echo ""
        echo -e "${YELLOW}Building Docker image...${NC}"
        if [ -f "Dockerfile" ]; then
            docker build -t smart-city:latest .
            echo -e "${GREEN}✓ Docker image built${NC}"
            echo ""
            echo -e "${YELLOW}To run locally: docker run -p 3000:3000 smart-city:latest${NC}"
        else
            echo -e "${RED}❌ Dockerfile not found${NC}"
        fi
        ;;
    4)
        echo ""
        echo -e "${GREEN}✓ Build files are ready in .next directory${NC}"
        echo -e "${YELLOW}Next steps:${NC}"
        echo "1. Commit your changes: git add . && git commit -m 'Deploy ready'"
        echo "2. Push to GitHub: git push origin main"
        echo "3. Connect to Vercel/Netlify/AWS and select your repository"
        ;;
    *)
        echo -e "${RED}❌ Invalid option${NC}"
        exit 1
        ;;
esac

echo ""
echo -e "${GREEN}================================"
echo "Deployment process complete!"
echo "================================${NC}"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo "1. Visit https://vercel.com/dashboard to manage your deployment"
echo "2. Set up your custom domain"
echo "3. Configure environment variables if needed"
echo "4. See DEPLOYMENT_GUIDE.md for detailed instructions"
echo ""
