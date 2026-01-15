# Duck Generator Feature

## Overview
A web interface where users can describe any duck they imagine and see it generated as an image. The interface should be fun, encouraging, and duck-themed throughout.

## Requirements

1. **Input Field**: Text input for duck descriptions
2. **Generate Button**: Triggers duck generation
3. **Loading State**: Shows "Hatching your duck..." while generating
4. **Image Display**: Shows the generated duck image
5. **Generate Another Button**: Allows creating more ducks
6. **Error Handling**: Shows encouraging, duck-themed error messages
7. **Validation**: Ensures "duck" is in the description

## User Flow

1. User enters a duck description (e.g., "a duck wearing sunglasses")
2. User clicks "Generate Duck" button
3. System validates the description contains "duck"
4. Loading message appears: "Hatching your duck..."
5. System calls backend API
6. Generated duck image appears with success message
7. "Generate Another" button appears
8. User can generate more ducks

## Technical Details

### API Functions (duck-themed names)
- `quackFetch(description)` - Main API call to generate duck
- `waddle()` - Health check function

### State Management
- `prompt` - User's duck description
- `loading` - Boolean for loading state
- `generatedDuck` - Object with image data and message
- `error` - Error message string or null

### Error Handling
- Network errors: "Quack! Can't reach the duck pond right now..."
- Invalid input: "Quack quack! Please describe a duck!"
- Missing "duck": "That doesn't sound like a duck! Please include 'duck' in your description."
- API errors: "Oops! That duck didn't hatch properly. Try again?"

### UI Components
- Input field (already working)
- Generate button (disabled when loading or empty prompt)
- Loading indicator with duck emoji and message
- Image display area
- Success message
- Generate Another button
- Error message display

## Success Criteria

- [ ] User can enter a duck description
- [ ] Validation ensures "duck" is in description
- [ ] Loading state shows while generating
- [ ] Generated duck image displays correctly
- [ ] Success message appears
- [ ] Generate Another button works
- [ ] Errors show encouraging duck-themed messages
- [ ] All API functions use duck-themed names
- [ ] Uses async/await (no .then() chains)
