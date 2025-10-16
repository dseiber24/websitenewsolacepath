# Shopify Integration Setup Guide

## 📋 Required Setup Steps

### 1. Get Your Shopify Storefront Access Token

1. **Log into your Shopify Admin Panel**
2. **Go to Apps > Manage private apps** (or Apps > App and sales channel settings > Develop apps)
3. **Create a private app** if you haven't already
4. **Enable Storefront API access**
5. **Copy the Storefront access token**

### 2. Update Configuration

Edit `shopify-store.js` and replace:

```javascript
const SHOPIFY_CONFIG = {
    domain: 'solacepath.myshopify.com', // Your actual Shopify domain
    storefrontToken: 'YOUR_STOREFRONT_ACCESS_TOKEN' // Paste your token here
};
```

### 3. Required Shopify Permissions

Make sure your Storefront API has these permissions:
- ✅ `unauthenticated_read_product_listings`
- ✅ `unauthenticated_read_product_inventory`
- ✅ `unauthenticated_read_product_tags`
- ✅ `unauthenticated_read_selling_plans`

### 4. Test Integration

1. **Save your changes**
2. **Refresh your website**
3. **Check browser console** for any errors
4. **Products should load automatically**

## 🔧 Features Included

### ✅ **Live Product Loading**
- Fetches real products from your Shopify store
- Shows actual product images, names, and prices
- Handles loading states and errors gracefully

### ✅ **Fallback System**
- If API fails, shows static placeholder products
- Ensures your site always displays products

### ✅ **Cart Integration**
- "Shop Now" buttons redirect to actual product pages
- Ready for advanced cart functionality with Buy SDK

### ✅ **Responsive Design**
- Products display properly on all devices
- Matches your red/black theme

## 🚨 Troubleshooting

### Products Not Loading?
1. **Check browser console** for error messages
2. **Verify your Storefront token** is correct
3. **Ensure your domain** is spelled correctly
4. **Check CORS settings** in Shopify admin

### Still Using Fallback Products?
- This is normal if you haven't set up the API yet
- Products will still work, they just redirect to your main store

### Need Help?
- Check Shopify's [Storefront API documentation](https://shopify.dev/api/storefront)
- Verify your private app settings
- Test your token with a tool like Postman

## 📱 Next Steps

1. **Set up your Shopify store** if you haven't already
2. **Add your products** in Shopify admin
3. **Get your API credentials** following the steps above
4. **Update the configuration** in `shopify-store.js`
5. **Test the integration** on your website

Your products will then load dynamically from Shopify with real images, prices, and direct links to purchase!