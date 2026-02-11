# Deploying Optimized Frontend to Vercel

## Overview
This guide explains how to deploy your optimized frontend to Vercel after reducing the bundle size to fit within Vercel's limits.

## Pre-deployment Steps

### 1. Clean Up Build Artifacts
Before deploying, clean up any existing build artifacts:
```bash
cd frontend
rm -rf .next
rm -rf node_modules/.cache
```

### 2. Install Dependencies
Install only production dependencies to minimize the deployment size:
```bash
npm ci --production
```

### 3. Build the Application
Build the application with optimizations:
```bash
npm run build
```

## Deployment Steps

### Option 1: Deploy Using Vercel CLI

1. Install Vercel CLI globally:
```bash
npm install -g vercel
```

2. Navigate to the frontend directory:
```bash
cd C:\Users\CSC\Desktop\Hackathon-5-phases\Hackathon-2\phase-3\frontend
```

3. Deploy to Vercel:
```bash
vercel --prod
```

### Option 2: Deploy via Git Integration

1. Commit your changes:
```bash
git add .
git commit -m "Optimize frontend for Vercel deployment"
git push origin main
```

2. Connect your repository to Vercel:
   - Go to https://vercel.com/dashboard
   - Click "Add New..." and select "Project"
   - Import your Git repository
   - Vercel will automatically detect this is a Next.js project
   - Set the build command to `npm run build`
   - Set the output directory to `.next`
   - Set the development command to `npm run dev`

## Environment Variables

Make sure to set the following environment variables in your Vercel project settings:

- `NEXT_PUBLIC_API_BASE_URL`: The URL of your deployed backend API (e.g., `https://backs-hdm5185c0-tahami-kashif2s-projects.vercel.app`)

## Important Notes

1. The `.vercelignore` file has been configured to exclude unnecessary files like:
   - node_modules/
   - .next/ (during rebuild)
   - Large media files


2. The `next.config.js` has been optimized to:
   - Disable server-side image optimization
   - Enable compression
   - Optimize package imports
   - Configure webpack for smaller bundles

3. The `vercel.json` has been updated to:
   - Add caching headers
   - Configure function settings

## Troubleshooting

If you encounter issues during deployment:

1. **Size Limit Exceeded**: Make sure you're only installing production dependencies (`npm ci --production`)
2. **Build Failures**: Check that all environment variables are properly set
3. **API Connection Issues**: Verify that the `NEXT_PUBLIC_API_BASE_URL` points to your deployed backend
4. **Asset Loading Problems**: Images are served as-is without Next.js optimization due to size constraints

## Post-Deployment Verification

After deployment:

1. Visit your deployed frontend URL
2. Test the chat functionality
3. Verify that all components load correctly
4. Check that the frontend can communicate with your backend API