# How to Change Your Profile Image

## Easy Method:
1. Replace the file `/app/frontend/public/images/venkanna-profile.jpg` with your new image
2. Keep the same filename: `venkanna-profile.jpg`
3. Recommended size: 600x600 pixels (square)
4. Supported formats: JPG, PNG

## To Hide/Show Image:
In `/app/frontend/src/components/mock.js`, change:
```javascript
showImage: true  // Set to false to hide image completely
```

## To Change Image Path:
In `/app/frontend/src/components/mock.js`, change:
```javascript
profileImage: "/images/your-new-image.jpg"
```

That's it! Your image will automatically update on the website.