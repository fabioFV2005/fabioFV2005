<img src="assets/hero.svg" width="100%" alt="Fabio Fernández, software developer and QA automation engineer. Balloons lettered A to E rise beside the name.">

I'm a developer who loves writing code and gets just as curious about how it breaks. I currently work as a QA automation engineer at Digital Harbor. I also build web apps, APIs and computer vision projects, solve algorithm problems and study design patterns. I'm based in Bolivia.

**I'm open to software development roles.** [Message me on LinkedIn](https://www.linkedin.com/in/fabio-daniel-fernandez-veizaga-cbba2005) or [send me an email](mailto:fabiofernandezvei0605@gmail.com).

**I work with:** Java, Python, TypeScript, JavaScript, C++, React, Node.js, FastAPI, TensorFlow

- **ICPC 2026:** qualified for the regionals at the contest in Sucre, Bolivia
- **Fintech Bicentennial Hackathon 2025:** winner with AyniNet, which validates payments without internet in rural Bolivia. I led the team and built the application, from architecture and design patterns through the whole development cycle. It identifies people by face and fingerprint, sends receipts by SMS and runs on solar power ([read the story, in Spanish](https://dplnews.com/bolivia-tecnologia-con-impacto-estudiantes-de-unifranz-ganan-hackathon-nacional-con-propuesta-de-inclusion-financiera-rural/))
- **NASA Space Apps Challenge:** participant
- **Research:** Merit for Excellence in Research 2025, Universidad Franz Tamayo (UNIFRANZ), for contributions to academic conferences

<img src="assets/contest.jpg" width="100%" alt="Two teammates in black shirts share one computer at a programming contest, with balloons floating above the other teams.">

<sub>One computer, one team, and balloons for the problems you solve.</sub>

## I solve it, then I solve it better

I practice programming logic every day. I often keep my first solution next to the improved one, because the distance between them is what I actually learned.

### Two pointers: stop checking what can't win

<img src="assets/two-pointers.svg" width="100%" alt="Animation of Container With Most Water solved two ways. Checking every pair takes 36 comparisons, two pointers takes 8, and both find the best area of 49.">

The shorter wall limits the water, so keeping it can never lead to a better answer. Dropping it rules out a whole group of pairs at once. This runs on the same input as [my C++ solution](https://github.com/fabioFV2005/cpp-algorithms-and-data-structures/blob/HEAD/techniques/two_pointers/11-ContainerWithMostWater.cpp).

### Sliding window: don't redo work you already did

<img src="assets/sliding-window.svg" width="100%" alt="Animation of finding the best sum of five neighbours. Adding every window from scratch reads 40 values, the sliding window reads 19, and both find the best sum of 30.">

Neighbouring windows share almost everything. Subtract the value that leaves, add the one that enters, and the window size stops mattering.

### Why it matters: the input always grows

<img src="assets/complexity.svg" width="100%" alt="Chart of steps against input size. O(n²) shoots up, O(n log n) climbs steadily, O(n) grows in a straight line, O(log n) barely rises and O(1) stays flat.">

Some of my own before and after:

| Problem | First version | Better version | What changed |
|---|---|---|---|
| Maximum average subarray | [O(n·k)](https://github.com/fabioFV2005/cpp-algorithms-and-data-structures/blob/HEAD/techniques/sliding_window/541-MaxiumAverageSubArrayI-naiveApproach.cpp) | [O(n)](https://github.com/fabioFV2005/cpp-algorithms-and-data-structures/blob/HEAD/techniques/sliding_window/541-MaxiumAverageSubArrayI-SlidingWindow.cpp) | Sliding window |
| Product of array except self | [O(n²)](https://github.com/fabioFV2005/java_logic_dsa/blob/HEAD/src/main/java/org/example/exercises/ineficient/ProductArrayExceptSelf.java) | [O(n)](https://github.com/fabioFV2005/java_logic_dsa/blob/HEAD/src/main/java/org/example/exercises/arrays/ProductArrayExceptSelf.java) | Prefix and suffix products |
| Two sum | [O(n²)](https://github.com/fabioFV2005/cpp-algorithms-and-data-structures/blob/HEAD/vectors/twoSum.cpp) | [O(n log n)](https://github.com/fabioFV2005/cpp-algorithms-and-data-structures/blob/HEAD/techniques/two_pointers/TwoSum.cpp) | Sort, then two pointers |
| Soldier and bananas | [O(w)](https://github.com/fabioFV2005/cpp-algorithms-and-data-structures/blob/HEAD/math/SoldiersAndBananas-NaiveApproach.cpp) | [O(1)](https://github.com/fabioFV2005/cpp-algorithms-and-data-structures/blob/HEAD/math/SoldiersAndBananas-MathApproach.cpp) | A formula instead of a loop |
| Hit the lottery | [O(n)](https://github.com/fabioFV2005/java_logic_dsa/blob/HEAD/src/main/java/org/example/exercises/math/HitTheLottery.java) | [O(1)](https://github.com/fabioFV2005/java_logic_dsa/blob/HEAD/src/main/java/org/example/exercises/math/HitTheLotteryOptimized.java) | Division instead of repeated subtraction |

There's more in [C++](https://github.com/fabioFV2005/cpp-algorithms-and-data-structures) and [Java](https://github.com/fabioFV2005/java_logic_dsa): binary search, backtracking, greedy, dynamic programming.

## AI agents write drafts. I make the decisions.

I use agentic AI as part of my normal workflow. It makes me faster, and it doesn't get to replace my judgment: if I can't explain a change, I don't merge it.

<img src="assets/agent-loop.svg" width="100%" alt="Animation of my workflow. I define the problem, an agent writes a draft, tests try to break it, I review every line, then it merges. Failed tests and rejected reviews go back to the agent.">

## Things I've built

**[Fire-hunting drone](https://github.com/fabioFV2005/fireFinder)** · Unity, C#, FastAPI<br>
A simulated drone that searches for a fire, flies to it and puts it out on its own. A state machine drives the flight, and a YOLO model tells it what the camera sees.

**[Fire detection model](https://github.com/fabioFV2005/fire-detection-yolov8)** · Python, YOLOv8<br>
Fire and smoke detection trained on a custom dataset, reaching 0.98 mAP50 on validation after 50 epochs.

**[Grape disease classifier](https://github.com/fabioFV2005/grappe_dissease_classifier)** · Python, TensorFlow, EfficientNet<br>
Tells three leaf diseases apart from healthy leaves. It got 401 of 409 test images right, and the repo lists the 8 it missed.

**[Sign language recognition](https://github.com/fabioFV2005/integrador_LSB)** · Python, MediaPipe, Keras, Flutter<br>
Reads body and hand keypoints from video to recognize signs, with a mobile app in progress.

**[Mini Jest](https://github.com/fabioFV2005/framework_testing_js)** · JavaScript<br>
A tiny testing framework I wrote to understand what happens when a test runs.

## Always learning

- **Security:** Ethical Hacker, Cisco Networking Academy (2026)
- **Agentic AI:** Claude Code 101 and Introduction to Model Context Protocol, Anthropic (2026)
- **Backend:** NestJS and microservices, .NET Core with SQL Server and JWT, Udemy
- **Languages:** advanced Python and modern JavaScript, Udemy

## Let's talk

[LinkedIn](https://www.linkedin.com/in/fabio-daniel-fernandez-veizaga-cbba2005) · [fabiofernandezvei0605@gmail.com](mailto:fabiofernandezvei0605@gmail.com)
