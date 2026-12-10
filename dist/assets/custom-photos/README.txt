Custom Photo Slots Directory
===========================
Drop your personal images here (JPG, PNG, or WEBP), then open
`src/data/scenesData.js` and update the `CUSTOM_PHOTO_SLOTS` object:

- `CUSTOM_PHOTO_SLOTS.scene4.src = '/assets/custom-photos/your-scene4-photo.jpg'`
- `CUSTOM_PHOTO_SLOTS.scene10.src = '/assets/custom-photos/your-scene10-photo.jpg'`
- `CUSTOM_PHOTO_SLOTS.ending.src = '/assets/custom-photos/your-ending-photo.jpg'`

All photo frames use locked frame dimensions and `object-fit: cover`, so any
photo aspect ratio fits cleanly without distorting or breaking layout.
