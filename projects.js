window.PROJECTS = [
  {
    "id": "miniature-rem",
    "title": "Miniature REM",
    "description": "A small working replica of my city Montreal’s light rail system(REM) that’s controlled with wifi thanks to an ESP32, and has multiple announcements that are used on the REM directly on the website, and uses DC motors controlled by my phone thanks to motor drivers.",
    "origin": "personal",
    "institution": "",
    "start": "2026-11",
    "end": "2026-12",
    "status": "ongoing",
    "technologies": [
      "ESP32",
      "DC motors",
      "Wifi",
      "C++",
      "and more"
    ],
    "disciplines": [],
    "collaborators": [],
    "links": [],
    "images": [],
    "sections": {
      "overview": "This project is about building Montreal's light rail system, the REM, but a bit smaller and also with wheels that I can control with my phones. This miniature train can drive around and also do a lot of sounds that are actually on the real REM. It was mostly for fun and also to discover electronics like SD card sound, and also to learn how to use the ESP32 with the Wi-Fi system.",
      "motivation": "The REM is what inspired this project. I think that the light rail system is very interesting and very helpful in my daily life. I thought it would be appropriate to build a miniature version of it just for fun and also to showcase and learn a bit more about basic electronics.",
      "requirements": "I wanted it to be phone-controlled, so I had to use an ESP32 and create its own Wi-Fi on a website. Also, I had to use a micro SD card to be able to put the sounds because I wanted sounds for it to look cool. It had to fit inside the enclosure, and the motors had to placed for me to be able to install wheels. Website and the code had to work well without any bugs.",
      "concepts": "At first, I wanted to use cardboard to make the shape of the REM. Then I remembered that at Gare Centrale, they still offer the REM that they gave during the opening of the light rail, so I travelled there, and then I found it cool.\n\nI started to design the electronics. I tested:\n1. the sound system\n2. the motors\n3. I tried with my phone\n4. I installed it inside the RAM and made sure everything worked\n\n\nThen I had to optimise the wires because it was a bit chaotic, and I had to 3D print some wheels, which at first weren't good, but then I fixed them, and it works.",
      "research": "For this thing to work, I had to learn how to code a bit of HTML and how to use the ESP32 with Arduino IDE. Also, I had to know how the motor driver works and how to put the sounds. I chose the ESP32 because I heard it's an easy microcontroller to work with, and it's also very powerful, and it has the Wi-Fi, which I need.",
      "calculations": "X",
      "components": "ESP32 with WiFi,motor driver, motors, YX5300 MP3 module, jumper wires, Micro SD card, arduino IDE, Speaker, Enclosure, LED, rechargable 9V battery, power supply module",
      "development": "Right now, the motor works fine. All of the sounds that I wanted play carefully, and the ESP32 and the Wi-Fi work perfectly. On PC, it's a bit slow.",
      "testing": "I started by making each individual piece of this project work. I started with the audio, which worked fine. Then I did the motors, which, after a few debugging sessions, worked. After that, I went to Gare Centrale to get the enclosure, and then I started assembling. There were some bugs, but I managed to fix everything.\n\nThe website which I used and the code had many versions, so I had to improve it over time. Also, at first, the website was ugly, so I fixed it to make it a bit prettier.",
      "problems": "At first, the motors didn't work with the motor driver, but then I figured out it's because I messed up the pins, like I didn't use the pin correctly. After that, I don't know why, but the first 9 sounds weren't working, and the order was weird. I just started the sounds from 0010 instead of 0001, because how the module works is that the sound had to be from 000x to 9999. After that, sometimes the wires were a bit loose, so it didn't want it to work, especially the motors. I had to fix them and solder them.",
      "results": "The REM is able to run using my phone. The motors work fine. Also, I can make every audio that I put play using my phone, and there's also a little LED which I can activate or deactivate depending on what I want. I learned how to use an ESP32 and how to work with circuits. And I managed to use my phone, which I'm very happy about.",
      "future": "For future improvement, I want to make the wheels rotate so it doesn't always go straight. Then I want to try to use a screen to display stuff like an A1- Brossard, for example. Also, I want to make it move on its own one day. Also, I want to make the LED activate automatically using a photoresistor.",
      "gallery": "192.168.4.1"
    }
  },
  {
    "id": "organization-system-multi-machine",
    "title": "Organization System/Multi-Machine",
    "description": "A system, and a device to help me organize my stuff. The device also shows useful informations",
    "origin": "personal",
    "institution": "",
    "start": "2027-01",
    "end": "",
    "status": "ongoing",
    "technologies": [
      "ESP32",
      "Touchscreen",
      "Arduino IDE",
      "Wifi",
      "Bluetooth",
      "and more"
    ],
    "disciplines": [],
    "collaborators": [],
    "links": [],
    "images": [],
    "sections": {
      "future": "I would like to make the device compatible with the inventions I already have like the miniature REM, and other future inventions I’ll build"
    }
  },
  {
    "id": "automatic-water-bottle",
    "title": "Automatic water Bottle",
    "description": "A water bottle that can shoot water into my mouth, and display how much I drank",
    "origin": "personal",
    "institution": "",
    "start": "2027-01",
    "end": "",
    "status": "ongoing",
    "technologies": [
      "Solenoid Valve",
      "Arduino",
      "LCD",
      "and more"
    ],
    "disciplines": [],
    "collaborators": [],
    "links": [],
    "images": [],
    "sections": {
      "future": "I would like to add a fingerprint system to make sure I’m the only one using it."
    }
  }
];
