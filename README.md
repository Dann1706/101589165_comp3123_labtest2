# COMP3123 - Lab Test 2

**Student Name:** Daniel Alvarez  
**Student ID:** 101589165  
**Course:** COMP3123 - Full Stack Development I  
**Institution:** George Brown College  

---

## Weather Application

A responsive React weather application that displays real-time
weather information using the OpenWeatherMap API.

## Project Links

- GitHub: https://github.com/Dann1706/101589165_comp3123_labtest2
- Live Application: INSERT_VERCEL_URL_HERE

## Technologies Used

- React.js
- Vite
- JavaScript
- Axios
- RxJS Observables
- OpenWeatherMap API
- HTML5 and CSS3
- Postman
- Vercel

## Features

- Search weather information by city name
- Default weather information for Toronto
- Current temperature in Celsius
- Dynamic weather icons
- Weather conditions and descriptions
- Feels-like temperature
- Minimum and maximum temperatures
- Humidity and atmospheric pressure
- Wind speed and direction
- Visibility and cloudiness
- Loading and error handling
- Responsive user interface

## React Concepts

- useState for state management
- useEffect for API requests
- Props for passing data between components
- RxJS Observables for asynchronous data retrieval
- Reusable React components
- Conditional rendering

## UI Design

The application uses the Poppins font and a custom colour
palette inspired by Color Hunt.

| Colour | Hex Code |
|---|---|
| Ocean Blue | #218DAE |
| Sky Blue | #2BBBD7 |
| Soft Yellow | #FCE59A |
| Sunshine Yellow | #FFD758 |

## Installation

1. Clone the GitHub repository.
2. Run `npm install`.
3. Create a `.env.local` file in the project root.
4. Add your OpenWeatherMap API key:

   `VITE_WEATHER_API_KEY=your_api_key`

5. Run `npm run dev`.

## Screenshots

### 1. Toronto - Postman API Testing
![Toronto Postman](screenshots/toronto-postman.png)

### 2. Toronto - Weather Dashboard
![Toronto Weather](screenshots/toronto-web.png)

### 3. London - Postman API Testing
![London Postman](screenshots/london-postman.png)

### 4. London - Weather Dashboard
![London Weather](screenshots/london-web.png)

### 5. Invalid City - Postman API Testing
![Invalid City Postman](screenshots/invalid-city-postman.png)

### 6. Invalid City - Error Handling
![Invalid City Weather](screenshots/invalid-web.png)


## Testing

The OpenWeatherMap API was tested using Postman.
The application was tested with valid and invalid city names
to verify weather retrieval and error handling.

## Deployment

The application was successfully built and deployed using
Vercel. The live application was tested to verify its
functionality.
