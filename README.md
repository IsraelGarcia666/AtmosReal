# 🌍 AtmosReal – Planetary Weather Intelligence

**Version:** 1.0.0  
**Status:** Completed – Final academic release  
**Developer:** Israel Garcia Real  
**Course:** Web Development 1 – Front End  
**Institution:** Laurea University of Applied Sciences  
**Assignment:** Project 3 – JavaScript Application Using External Libraries

- **Live application:** https://israelgarciareal.dev/AtmosReal/
- **GitHub repository:** https://github.com/IsraelGarcia666/AtmosReal
- **Video presentation:** [AtmosReal – Planetary Weather Intelligence](https://youtu.be/ryCJI7wqBtM)

## Project Overview

AtmosReal is an interactive weather application featuring a rotating
3D Earth inspired by the view from the Moon.

The idea is to allow users to explore the planet, select geographical
locations and access weather forecasts through an interactive and
responsive interface.

The visual concept combines a cybernetic design with realistic
planetary colors, atmospheric effects and dynamic themes based on
day, night and weather conditions.

## Main Features

- Cinematic Moon-inspired introduction
- Interactive rotating 3D Earth
- Manual rotation and zoom
- Smooth planetary camera transitions
- Real-time solar illumination and nighttime city lights
- Real-time and exploration observation modes
- Geographical location selection
- Worldwide city search
- Reverse geocoding and geographical identification
- Current weather information
- Five-day weather forecast
- Interactive temperature and precipitation charts
- Line, bar and area chart visualization
- Weather-dependent visual themes
- Transparent glass interface
- Responsive desktop and mobile layouts
- Touchscreen navigation and pinch zoom
- Educational geographical exploration

## Educational Value

AtmosReal encourages users to discover our planet through interactive
weather and geographical exploration.

The integration of reverse geocoding allows users to identify
unfamiliar cities, towns, regions and countries by selecting
locations directly on Earth.

This educational dimension emerged naturally during the development
and testing process, when exploring the globe revealed geographical
relationships that were previously unfamiliar to the developer.

The combination of geographical discovery, current weather information,
day and night illumination and interactive forecasts provides an
engaging environment for learning about our planet.

## Technologies Used

| Technology               | Purpose                                       |
| ------------------------ | --------------------------------------------- |
| HTML5                    | Application structure                         |
| CSS3                     | Custom styling and cinematic animations       |
| JavaScript               | Application logic                             |
| Tailwind CSS             | Responsive user interface                     |
| jQuery                   | Events, AJAX, animations and DOM manipulation |
| Globe.gl                 | Interactive 3D Earth                          |
| Three.js                 | 3D graphics and custom shaders                |
| Solar Calculator         | Solar position calculations                   |
| Open-Meteo               | Current weather and forecast data             |
| Open-Meteo Geocoding API | Worldwide city search                         |
| Photon                   | Reverse geocoding                             |
| OpenStreetMap            | Geographical data                             |
| Chart.js                 | Interactive weather charts                    |
| Vite                     | Development and build environment             |
| Git                      | Version control                               |
| GitHub                   | Source code management                        |
| GitHub Pages             | Application deployment                        |

## Video Presentation

The project presentation is divided into two parts.

### Part 1 – Technical Implementation

- Software architecture and modular design.
- API integration and geographical data flow.
- Dynamic weather atmosphere.
- jQuery events, AJAX, DOM manipulation and animations.
- External JavaScript libraries and responsive design.

### Part 2 – Live Application Demonstration

- Cinematic lunar observation scene.
- Interactive planetary exploration.
- Real-time and exploration observation modes.
- Worldwide city search and reverse geocoding.
- Current weather and five-day forecasts.
- Interactive weather charts and dynamic visual themes.

## Initial Wireframes

The initial wireframes are stored in the `docs/wireframes/` directory.

They represent the original concept for the landing page,
weather dashboard and mobile interface.

The final implementation evolved from these initial wireframes
through iterative development, functional testing and responsive
interface refinements.

## Development History

### v1.0.0 – Final Academic Release (2026-11-30)

- Completed the application for the Web Development 1 – Front End
  course at Laurea University of Applied Sciences.
- Consolidated the functionality developed throughout previous versions.
- Completed the technical documentation and study guide.
- Prepared software architecture and data-flow diagrams.
- Completed the PowerPoint presentation covering the application
  architecture, APIs, external libraries and jQuery implementation.
- Recorded a two-part video presentation covering the technical
  implementation and a live application demonstration.
- Finalized the technical references, credits and AI usage disclosure.

This release represents the first completed version of AtmosReal
and the conclusion of its initial academic development phase.

The project will remain open to future development, extending its
educational, geographical and meteorological capabilities.

**Explore Earth. Discover geography. Interact with live weather data.**

### v0.5.0 – Advanced Weather Visualization & Geographical Discovery (2026-11-29)

- Implemented dynamic weather-dependent interface colors and
  atmospheric dashboard effects.
- Integrated Chart.js for interactive five-day weather visualization.
- Added line, bar and area chart options.
- Implemented temperature and precipitation probability charts.
- Added explicit checkbox controls for maximum and minimum temperatures.
- Added interactive chart tooltips for desktop and touchscreen devices.
- Integrated Photon reverse geocoding using OpenStreetMap data.
- Implemented geographical identification when selecting locations
  directly on Earth.
- Preserved coordinate-based weather retrieval when geographical
  identification is unavailable.
- Implemented cancellation of unfinished geographical lookup requests.
- Introduced an educational tagline synchronized with the cinematic
  lunar landscape and Start here button animations.
- Refined desktop camera positioning to improve the introductory
  composition while preserving mobile layouts.

AtmosReal extends beyond conventional weather applications by
combining cinematic planetary exploration, geographical discovery
and interactive weather analytics.

### v0.4.1 – Cinematic Transition Refinements (2026-11-28)

- Introduced smooth four-second planetary camera transitions.
- Synchronized the lunar landscape and Start here button fades.
- Implemented delayed appearance of the exploration interface.
- Added gradual fade-in and fade-out effects for the glass panels.
- Refined camera distances for introduction and exploration states.
- Preserved responsive camera positioning across device orientations.
- Corrected the favicon directory and verified its functionality.

The slower cinematic transitions are an intentional UX design
decision, allowing visitors to appreciate Earth's beauty and
rotation before entering the interactive weather experience.

### v0.4.0 – Cinematic Experience (2026-11-28)

- Introduced a cinematic lunar observation scene with an
  interactive Start here button.
- Implemented transparent glass panels for exploration guidance,
  current weather and five-day forecasts.
- Developed adaptive desktop, mobile portrait and landscape layouts.
- Extended the starfield background to the detailed weather dashboard.
- Improved touchscreen scrolling and two-finger pinch zoom.
- Optimized planetary camera distance for compact landscape screens.
- Implemented responsive weather dashboard navigation.
- Refactored and consolidated CSS styles and media queries.
- Deployed AtmosReal through GitHub Pages under the developer's
  personal domain.
- Tested responsive behavior using Chrome DevTools and a physical
  Android smartphone.

### v0.3.0 – Weather Intelligence and Global City Search

**Released: November 27, 2026**

#### Added

- Open-Meteo weather API integration using jQuery AJAX.
- Worldwide city search using the Open-Meteo Geocoding API.
- Dynamic search results with city, region and country information.
- Animated planetary navigation to selected geographical locations.
- Current weather dashboard with detailed atmospheric information.
- Five-day weather forecast with dynamically generated cards.
- Weather condition interpretation based on WMO weather codes.
- Dynamic weather icons with daytime and nighttime support.
- Local time, time zone, elevation, sunrise and sunset information.

#### Improved

- Reusable location selection function for globe interaction and city search.
- Reset functionality to clear search results, weather information and geographical markers.
- AJAX request management to prevent outdated weather and search responses.
- Responsive weather dashboard using Tailwind CSS.
- Code organization and documentation.

#### Testing

- Functional testing of planetary navigation, city search and weather retrieval.
- Successful JavaScript syntax validation.
- Successful Vite production build.
- Successful production preview testing.

#### Known limitations

- Search interface may overlap Earth on smaller viewports.
- Forecast card alignment requires further refinement.
- Mobile camera distance requires further optimization.
- Large JavaScript bundle generates a non-critical build warning.

Most of these layout and responsiveness limitations were
addressed in subsequent versions. JavaScript bundle size
optimization remains a future development objective.

### Version 0.2.0 – Interactive 3D Earth

- Implemented an interactive 3D Earth using Globe.gl and Three.js.
- Added automatic rotation, manual navigation and zoom controls.
- Implemented geographical selection with pulsating location markers.
- Created a Moon-inspired observation environment.
- Implemented solar illumination based on the current UTC time.
- Added nighttime city lights and decorative cloud formations.
- Developed custom GLSL shaders and color-space management.
- Added real-time and exploration observation modes.
- Implemented responsive camera positioning.
- Optimized portrait and landscape layouts using CSS media queries.
- Tested responsive layouts using Chrome DevTools.
- Successfully built and tested the production application using Vite.

### Version 0.1.0 – Initial Plan and Wireframe

- Established the project concept and identity.
- Created initial wireframes.
- Initialized the local development environment.
- Installed Vite and Tailwind CSS.
- Created the GitHub repository.
- Added the MIT License.

## External Resources and Technical References

### Course Materials

- Laurea University of Applied Sciences.
  Web Development 1 – Front End.
  Juho Kastemaa course materials, tutorials, workshop exercises
  and assignment instructions available in Canvas (2026).

### jQuery and JavaScript Learning Resources

- jQuery:
  https://jquery.com/
- jQuery Releases:
  https://releases.jquery.com/
- W3Schools – jQuery Syntax:
  https://www.w3schools.com/jquery/jquery_syntax.asp
- W3Schools – jQuery Selectors:
  https://www.w3schools.com/jquery/jquery_selectors.asp
- jQuery Learning Center – Introduction to Events:
  https://learn.jquery.com/events/introduction-to-events/
- jQuery Learning Center – Effects:
  https://learn.jquery.com/effects/
- jQuery AJAX Shorthand Methods:
  https://api.jquery.com/category/ajax/shorthand-methods/
- jQuery .load() Method:
  https://api.jquery.com/load/
- jQuery AJAX:
  https://api.jquery.com/jQuery.ajax/

### Planetary Visualization and 3D Graphics

- Globe.gl:
  https://globe.gl/
- Globe.gl – Day and Night Cycle Example:
  https://globe.gl/example/day-night-cycle/
- Globe.gl – Clouds Example:
  https://globe.gl/example/clouds/
- Three.js:
  https://threejs.org/
- Three.js – Color Management:
  https://threejs.org/manual/pages/color-management.html
- Solar Calculator:
  https://www.npmjs.com/package/solar-calculator

### Weather and Geographical Data

- Open-Meteo Weather Forecast API:
  https://open-meteo.com/en/docs
- Open-Meteo Geocoding API:
  https://open-meteo.com/en/docs/geocoding-api
- Photon – Reverse Geocoding:
  https://github.com/komoot/photon
- OpenStreetMap contributors:
  https://www.openstreetmap.org/copyright

### Weather Data Visualization

- Chart.js:
  https://www.chartjs.org/docs/latest/

### Styling and Development Tools

- Tailwind CSS:
  https://tailwindcss.com/
- Vite:
  https://vite.dev/
- Git:
  https://git-scm.com/
- GitHub Pages:
  https://docs.github.com/en/pages

The Earth, nighttime lights, clouds and starfield textures
are sourced from Globe.gl and Three-globe example assets.

The lunar foreground is AI-generated artwork.

The solar illumination is an approximation based on the
current date and time. Cloud formations are decorative
and do not represent live meteorological conditions.

Third-party assets remain subject to their respective
licenses and usage conditions.

## Future Development

AtmosReal is intended to continue evolving beyond its initial
academic submission.

Potential future developments include:

- Interactive geographical and cultural information cards.
- Historical overviews of selected cities, towns and regions.
- Photographs and visual information about selected locations.
- Integration with Wikipedia and Wikimedia Commons.
- Links to external historical, cultural and educational resources.
- Advanced planetary weather and atmospheric visualizations.
- Additional meteorological charts and analytical instruments.
- Application performance and loading optimizations.

The long-term vision is to combine weather intelligence, geography,
history and cultural discovery within a unified interactive
planetary experience.

## Known Limitations

- Earth's cloud texture is static and does not represent live
  global cloud coverage.
- Weather information is retrieved when a location is selected,
  rather than continuously streamed.
- Reverse geocoding identifies nearby geographical locations
  and may not always return an exact locality.
- Weather and geographical information depend on the availability
  of external API services.
- The relatively large JavaScript bundle may affect initial
  loading performance on slower internet connections.

## AI Usage and Original Concept

The original concept, creative direction, application name
and project objectives of AtmosReal were conceived by
the developer, Israel Garcia Real.

ChatGPT has been used as a technical and educational
assistant throughout the development process, supporting:

- Technical guidance and library selection.
- Translation of the original concept into wireframes.
- Code examples and implementation guidance.
- Generation of the lunar foreground artwork.
- GLSL shader development and troubleshooting.
- Responsive layout improvements.
- Debugging and problem-solving.
- Technical documentation and code explanations.

All implementations have been progressively reviewed,
tested and evaluated by the developer.

Design decisions, feature selection and the overall
creative direction remain the responsibility of the
developer.

AI assistance has also served as a learning resource
for understanding new technologies, programming
concepts and development practices.

During the advanced weather visualization phase, ChatGPT provided
technical and educational assistance with weather classification,
CSS custom properties, Chart.js configuration, reverse geocoding,
asynchronous request handling and interface refinements.

The developer established the creative direction, selected the
features, implemented and tested the modifications, and made
the final visual and functional design decisions.

## License

This project is licensed under the MIT License.
See the LICENSE file for details.

© 2026 Israel Garcia Real
