# UWU Student Guide

A static website built to help new students at Uva Wellassa University (UWU) settle into campus life faster and with less confusion.

Live site: https://samson-sr.github.io/Guide-for-UWU/

## Why I Built This

When I joined UWU as a new student, I struggled with a few basic things: finding my way around campus, knowing what clubs existed, and keeping track of assignment deadlines without a clear plan. There wasn't one single place that had all of this information for new students, so I decided to build it myself as part of my ICT coursework — and make it something future students could actually use.

## Features

**University Page**
- A full campus map showing all major buildings, with a legend for academic buildings, administration, amenities, parking, and entrances
- Detailed descriptions of each building (lecture halls, labs, canteens, the Student Union) so new students know what each one is for before they even arrive

**Events & Clubs Page**
- Overview of 10 active clubs at UWU across science, technology, arts, sports, music, and more
- A simple 3-step guide on how to join a club
- A calendar of major yearly university events (Orientation Week, Code Fest, Cultural Night, etc.)

**Smart Assignment Tracker**
- Pick an assignment type (writing, coding, lab report, presentation, or practical), enter a start date and deadline
- Live countdown timer (days, hours, minutes, seconds)
- Animated SVG progress ring showing time elapsed
- Color-coded urgency status (green → yellow → orange → red) as the deadline approaches
- An automatically generated 5-step roadmap tailored to the assignment type, with the current stage highlighted

**Other**
- Fully responsive design that works on mobile devices
- Smooth fade-in animations on scroll
- Auto-playing image slider on the home page

## Built With

- HTML
- CSS
- JavaScript

## Challenges I Faced

- **JavaScript logic for the Assignment Tracker:** I was confident with HTML and CSS, but JavaScript was still new to me. Building the countdown, the progress ring calculations, and the roadmap generator was the hardest part of this project. I planned out the logic manually first, then used AI tools to help me understand and refine the code, and asked friends for help debugging a few tricky spots.
- **Campus map:** UWU doesn't have an official digital campus map published anywhere online, so I had to create one myself. I combined the general layout from Google Maps with my own knowledge of the campus, sketched it out by hand, and then used an AI image generator to turn it into a clean, presentable map graphic.
- **Mobile responsiveness:** Getting the layout to work well on smaller screens took some extra research through tutorials before I got the hamburger menu and layouts behaving correctly.

## Project Structure

```
Guide-for-UWU/
├── index.html          # Home page
├── university.html     # Campus map & buildings
├── assignment.html     # Smart Assignment Tracker
├── events.html         # Events & Clubs
├── contact.html        # Contact information
├── about.html           # About the project
├── css/
│   └── style.css
├── js/
│   ├── main.js          # Navigation, animations
│   └── assignment.js    # Assignment tracker logic
└── images/
```

## Author

Built by Samson, an undergraduate student at Uva Wellassa University, as part of the ICT 142-3 coursework — and for every student who joins UWU after me.
