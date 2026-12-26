window.PROJECTS = [
  {
    "id": "miniature-rem",
    "title": "Miniature REM",
    "description": "A small working replica of my city Montreal’s light rail system(REM) that’s controlled with my phone.",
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
    "images": [
      "assets/projects/miniature-rem/1vrxrs8.jpg",
      "assets/projects/miniature-rem/qrwxz1.jpg",
      "assets/projects/miniature-rem/1rhn98m.jpg",
      "assets/projects/miniature-rem/jl6kge.jpg",
      "assets/projects/miniature-rem/1fybm2f.jpg",
      "assets/projects/miniature-rem/3g8e53.jpg",
      "assets/projects/miniature-rem/1o4qj8g.jpg",
      "assets/projects/miniature-rem/1jegnbe.jpg"
    ],
    "sections": {
      "overview": "This project is about building Montreal's light rail system, the REM, but a bit smaller and also with wheels that I can control with my phones. This miniature train can drive around and also do a lot of sounds that are actually on the real REM. It was mostly for fun and also to discover electronics like SD card sound, and also to learn how to use the ESP32 with the Wi-Fi system.",
      "motivation": "The REM is what inspired this project. I think that the light rail system is very interesting and very helpful in my daily life. I thought it would be appropriate to build a miniature version of it just for fun and also to showcase and learn a bit more about basic electronics.",
      "requirements": "I wanted it to be phone-controlled, so I had to use an ESP32 and create its own Wi-Fi on a website. Also, I had to use a micro SD card to be able to put the sounds because I wanted sounds for it to look cool. It had to fit inside the enclosure, and the motors had to placed for me to be able to install wheels. Website and the code had to work well without any bugs.",
      "concepts": "At first, I wanted to use cardboard to make the shape of the REM. Then I remembered that at Gare Centrale, they still offer the REM that they gave during the opening of the light rail, so I travelled there, and then I found it cool.\n\nI started to design the electronics. I tested:\n1. the sound system\n2. the motors\n3. I tried with my phone\n4. I installed it inside the RAM and made sure everything worked\n\n\nThen I had to optimise the wires because it was a bit chaotic, and I had to 3D print some wheels, which at first weren't good, but then I fixed them, and it works.",
      "research": "For this thing to work, I had to learn how to code a bit of HTML and how to use the ESP32 with Arduino IDE. Also, I had to know how the motor driver works and how to put the sounds. I chose the ESP32 because I heard it's an easy microcontroller to work with, and it's also very powerful, and it has the Wi-Fi, which I need.",
      "calculations": "X",
      "components": "ESP32 with WiFi,motor driver, motors, YX5300 MP3 module, jumper wires, Micro SD card, arduino IDE, Speaker, Enclosure, LED, rechargable 9V battery, power supply module",
      "development": "Right now, the motor works fine. All of the sounds that I wanted play carefully, and the ESP32 and the Wi-Fi work perfectly. On PC, it's a bit slow.",
      "testing": "I started by making each individual piece of this project work. I started with the audio, which worked fine. Then I did the motors, which, after a few debugging sessions, worked. After that, I went to Gare Centrale to get the enclosure, and then I started assembling. There were some bugs, but I managed to fix everything.\n\nThe website which I used and the code had many versions, so I had to improve it over time. Also, at first, the website was ugly, so I fixed it to make it a bit prettier. I made more tests, add the LED, and fit everything into the enclosure, and closed it.",
      "problems": "At first, the motors didn't work with the motor driver, but then I figured out it's because I messed up the pins, like I didn't use the pin correctly. After that, I don't know why, but the first 9 sounds weren't working, and the order was weird. I just started the sounds from 0010 instead of 0001, because how the module works is that the sound had to be from 000x to 9999. After that, sometimes the wires were a bit loose, so it didn't want it to work, especially the motors. I had to fix them and solder them. I had issues with fitting everything into the enclosure, and the switch was inside the enclosure. I had to semi-close the enclosure so that the motors can get out, and we can turn on-off the switch, and charge the REM. Also, the torque of the motor seemed to be too low to put the wheels, and for them to rotate. By its own, it does rotate.",
      "results": "The REM is able to function. The motors work fine. Sometimes, it slows down, but it works. Also, I can make every audio that I put play using my phone, and there's also a little LED which I can activate or deactivate depending on what I want. I learned how to use an ESP32 and how to work with circuits. And I managed to use my phone, which I'm very happy about.",
      "future": "For future improvement, I want to make the wheels rotate so it doesn't always go straight. Then I want to try to use a screen to display stuff like an A1- Brossard, for example. Also, I want to make it move on its own one day. Also, I want to make the LED activate automatically using a photoresistor. I also wanna add a door system where doors closes, and opens when pressing on the door buttons. I would also love to add an LCD display that displays the terminus",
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
      "overview": "I'm gonna be honest, sometimes my stuff aren't organized as I wish they would. Also, I thought it would be cool to fix that issue with my engineering skills. So I decided to build a machine that would be connected to other things and to a screen that would be able to help me organize my things I have to do. And also display some extra stuff. And it will allow me to also try to use a microcontroller with a screen in it",
      "motivation": "being able to better organize my things, learn how to use an ESP 32 with a screen. I hope that this project is gonna help me learn some new electronic skills and help me organize my stuff better. and also learn how to use API’s with a microcontroller",
      "requirements": "I needed to be pretty compact so I can bring it with me almost everywhere I want and I wanted to have the ESP 32 with the screen and I also need some sensors to be able to have some extra features",
      "concepts": "right now, I decided I want to put it inside a chocolate box(Ferrero Rocher) and put the micro controllers and the screen inside, but make the screen come in the outside and add some extra sensors. I want a joystick for some features. I also want to add an RFID device to make sure I’m the only one that can access it.",
      "research": "it’s an easy and straightforward a project to do. The main issue would be fitting everything inside the box and being able to cut openings for my components. The fact that the micro controller is inside the screen makes it easier and more compact and the screen is tactile so I don’t have to add some touch sensors or buttons. Some features like bluetooth might be more difficult to implement, because they require an external server.",
      "calculations": "X",
      "components": "ESP32-32E with s 2.8in LCD screen. 9V rechargeable battery, joystick, small LCD screen, physical buttons, Micro SD card, NFC reader, speaker, enclosure, extra microcontroller, breadboard power source, Real time clock",
      "development": "I started by testing the ESP 32 and the screen. At first, it didn’t properly work, but I realize I had to modify the arduino library that I used. After that, I tried the Arduino UNO, and concluded that everything that is important will go into ESP32, every sensors/other LCD into the UNO. Then, i connected them with UART. Created a server to host the informations using Python, and transfer the informations to ESP32. Added the Real time clock to the UNO, and got the weather and time on the screen using the internet, and real time clock. I designed the enclosure that will be 3d printed. I added 3 LED red yellow green like a traffic light. I added compatibility with my phone using bluetooth LTE, and the app Bluefy. I added  a Pomodoro timer, and a task organizing feature. Added RFIDz",
      "testing": "Tested UART Connection. Connection successful.  Test of API: successful. Server.py, website, and display of bus infos on CYD: sucessful. Weather, and time are being displayed.",
      "problems": "the ESP32 didn’t have enough pins for every component to work properly. Therefore, I had to find a solution. I decided that I'm gonna use a second microcontroller(Arduino UNO) which will be connected to ESP32 using UART. I made an error in the server.py, which didn’t make it work. Therefore, I read the code for 30 minutes before seeing the problem. The RFID didn’t work.",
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
      "overview": "this project a water bottle that shoots water directly into my mouth when I press the button using an air pump and a solenoid valve. It also displays, using an LCD, the % of water that i drank compared to my objective(2L).",
      "motivation": "I decided to do this project because I know that I wasn’t drinking enough water and I thought that if I make the process of drinking water fun, I would want to drink more. Also, it will allow me to track how much I drink to make sure that I respect the 2L that is recommended per day. I never worked with fluids so I hope that this project is gonna teach me how to use the air pump and solenoid valve. Also I’ve never used a boost converter before, and it will be my first time, because the pump needs 12V to work. Also, I think that having a futuristic water bottle with me is cool. Working with correlations, and doing many tests will also allow me to work on my statistics, because I mostly focus on theoretical math, and not enough on applied math.",
      "requirements": "The water bottle had to shoot water into my mouth. also, the circuitry had to be compact to leave spaces for the water bottle, and so that I don’t have to carry a huge water bottle around. also this is very important. there should not be any circuit part that goes inside the water that I’m going to drink because I don’t want Mr. cancer to join me. Also, to approximate water flow, I’ll do many test, and do a correlation to approximate it.",
      "concepts": "i’m thinking about using a water bottle and putting a solenoid valve and an pump. they should absolutely not touch the water at all. They should be connected to the bottle and only release the air. i’m also thinking about creating an enclosure(3D printed) where I’m gonna put another water bottle inside, which will be a plastic water bottle. this enclosure will look like a water bottle, but there will not be any water in it, only circuitry the plastic water bottle and probably some empty spaces. Also, I’m gonna add an LCD display that’s gonna tell me what % of water I drank.",
      "research": "I noticed that the components had reproductive harm and cancer risk. That’s why I cannot make them get in contact with the water. I also noticed that since the solenoid valve is gonna release or block air and not water, I’m gonna need a Normally Open one, so the air gets blocked inside the bottle when i use it. I will need to do some calculations to calculate the % of water, because the bottle will not be 2L. I’m planning to do 500ml, so I can fill it 4 times.",
      "calculations": "to calculate the volume consumed, I will use V = t x Q. Where v is the volume, t is the time, and Q is the water flow. I will have to do some test to approximate the water flow. It’s not gonna be perfect because the flow is not steady, but it will give me a nice idea. I’ll do many tests, and do a correlation. Then, i will get a %, and since there’s 4 filling, i will have to take that into account",
      "components": "Air pump, Arduino Microcontroller, DC-DC voltage booster, 3.7V battery, NO solenoid valve, plastic tubes, battery charging module, 3D printed enclosure, plastic water bottle, LED.",
      "future": "I would like to add a fingerprint system to make sure I’m the only one using it."
    }
  },
  {
    "id": "phone-blocker",
    "title": "Phone Blocker",
    "description": "A device to lock up my phone when I’m sleeping or when I should not be using it.",
    "origin": "personal",
    "institution": "",
    "start": "2027-01",
    "end": "",
    "status": "ongoing",
    "technologies": [
      "Arduino",
      "Iris Door",
      "Servo Motor",
      "LCD Display",
      "and more"
    ],
    "disciplines": [],
    "collaborators": [],
    "links": [],
    "images": [],
    "sections": {
      "overview": "I'm gonna be completely honest. At night or even when I have to focus, I always have the urge to use my phone. You might say, I can use a little bit of self-control, or I can just stow it away. But I know about self-control That I'm still gonna be doing it regardless. And about stowing it away, Well, I know I'm gonna be taking it again. That's why I thought, why not lock up my phone inside a box but make the box cool so I want to use it. And this is what this project is about.",
      "motivation": "I want to build this project so I can focus more on my things and also sleep a bit better without having my phone around me and being addicted to it when I don't need it in the occasion. Also, it's gonna allow me to be able to use the motors because I don't often get the opportunities to use motors, especially servo motors or stepper motors.",
      "requirements": "I want this project to have an iris door. Why? Because I think it's cool and it can really help me want to use it more because one of the main objective is that I need to make sure i want to use it. Also, it has to have a compartment the size of my phone, but the machine itself can be a bit larger but not too big.",
      "concepts": "In my initial concept, I want it to be round and I'm gonna have an iris door which is gonna be opened with a button. Also, I want to have an LCD that displays the time. And a light so I can see, for example, if I have to check something during the night. I also thought that I want to have an elevator so I can bring my phone up to me. And when it's locked up inside the machine, it goes down. Also, I got an idea. Since I know I would want to cheat to get my phone, I wanna make escape accessible, But extremely annoying so that I tell myself that it's not worth it.",
      "research": "For this project, I had to learn how to build an iris door because I never really researched it. And after a bit of research, I noticed it's not that hard Also, I figured out that I need a big servo motor because an iris door can have a high torque Which can make the system block.",
      "calculations": "X",
      "components": "Arduino UNO, servo motor, stepper motor, 3d printed Enclosure, 3.3V battery, battery charging device.",
      "future": "in future versions, I would like to add a fingerprint sensor to make sure I’m the only one who has access to my phone. also, I would like to make it move around. also, I would like to have a sensor that will detect that my phone is in here, and include it with the multi-machine."
    }
  }
];
