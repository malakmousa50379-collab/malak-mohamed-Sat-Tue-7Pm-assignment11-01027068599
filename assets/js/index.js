// WRITE YOUR JS CODE HERE


const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".app-section");

navLinks.forEach((link) => {
    link.addEventListener("click", function(e) {
        e.preventDefault();


        navLinks.forEach((item) => {
            item.classList.remove("bg-blue-500/10", "text-blue-400");
            item.classList.add("text-slate-300");
        });


        this.classList.add("bg-blue-500/10", "text-blue-400");
        this.classList.remove("text-slate-300");


        sections.forEach((section) => {
            section.classList.add("hidden");
        });


        const sectionId = this.dataset.section;
        document.getElementById(sectionId).classList.remove("hidden");
    });
});

//

async function getPlanets() {
    try {
        const response = await fetch(
            "https://solar-system-opendata-proxy.vercel.app/api/planets"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch planets");
        }

        const data = await response.json();

        console.log(data);

        displayPlanets(data.bodies);

    } catch (error) {
        console.error(error);
    }
}

function displayPlanets(planets) {

    const tbody = document.getElementById("planet-comparison-tbody");

    tbody.innerHTML = "";

    planets.forEach((planet) => {

        tbody.innerHTML += `
            <tr class="hover:bg-slate-800/30 transition-colors">

             <td class="px-4 md:px-6 py-3 md:py-4 sticky left-0 bg-slate-800 z-10">
    <div class="flex items-center space-x-3">

        <div
            class="w-6 h-6 md:w-8 md:h-8 rounded-full flex-shrink-0"
            style="background-color:
            ${
                planet.englishName === "Mercury" ? "#6b7280" :
                planet.englishName === "Venus" ? "#fb923c" :
                planet.englishName === "Earth" ? "#3b82f6" :
                planet.englishName === "Mars" ? "#ef4444" :
                planet.englishName === "Jupiter" ? "#fdba74" :
                planet.englishName === "Saturn" ? "#facc15" :
                planet.englishName === "Uranus" ? "#22d3ee" :
                "#2563eb"
            }">
        </div>

        <span class="font-semibold">
            ${planet.englishName}
        </span>

    </div>
</td>

                <td class="px-4 md:px-6 py-3 md:py-4">
                    ${(planet.semimajorAxis / 149597870.7).toFixed(2)}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4">
                    ${(planet.meanRadius * 2).toLocaleString()}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4">
                    ${planet.mass.massValue.toFixed(3)}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4">
                    ${
                        planet.sideralOrbit > 365
                            ? (planet.sideralOrbit / 365).toFixed(1) + " years"
                            : planet.sideralOrbit.toFixed(0) + " days"
                    }
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4">
                    ${planet.moons ? planet.moons.length : 0}
                </td>

                <td class="px-4 md:px-6 py-3 md:py-4">
                    ${
                        planet.englishName === "Jupiter" || planet.englishName === "Saturn"
                            ? "Gas Giant"
                            : planet.englishName === "Uranus" || planet.englishName === "Neptune"
                            ? "Ice Giant"
                            : "Terrestrial"
                    }
                </td>

            </tr>
        `;
    });
}

getPlanets();
const planetCards = document.querySelectorAll(".planet-card");


planetCards.forEach((card) => {

    card.addEventListener("click", function() {

        const planetName = this.dataset.planetId;

        updatePlanetDetails(planetName);

    });

});


function updatePlanetDetails(name) {


    const planetsImages = {
        mercury: "./assets/images/mercury.png",
        venus: "./assets/images/venus.png",
        earth: "./assets/images/earth.png",
        mars: "./assets/images/mars.png",
        jupiter: "./assets/images/jupiter.png",
        saturn: "./assets/images/saturn.png",
        uranus: "./assets/images/uranus.png",
        neptune: "./assets/images/neptune.png",
    };


    const planetData = {

        mercury: {
            name: "Mercury",
            description: "Mercury is the smallest planet and the closest planet to the Sun.",
            distance: "57.9M km",
            radius: "2,440 km",
            moons: "0"
        },

        venus: {
            name: "Venus",
            description: "Venus is the second planet from the Sun and the hottest planet.",
            distance: "108.2M km",
            radius: "6,052 km",
            moons: "0"
        },

        earth: {
            name: "Earth",
            description: "Earth is the third planet from the Sun and the only known planet with life.",
            distance: "149.6M km",
            radius: "6,371 km",
            moons: "1"
        },

        mars: {
            name: "Mars",
            description: "Mars is known as the Red Planet.",
            distance: "227.9M km",
            radius: "3,390 km",
            moons: "2"
        },

        jupiter: {
            name: "Jupiter",
            description: "Jupiter is the largest planet in our solar system.",
            distance: "778.5M km",
            radius: "69,911 km",
            moons: "95"
        },

        saturn: {
            name: "Saturn",
            description: "Saturn is famous for its beautiful rings.",
            distance: "1.4B km",
            radius: "58,232 km",
            moons: "146"
        },

        uranus: {
            name: "Uranus",
            description: "Uranus is an ice giant with a blue-green color.",
            distance: "2.9B km",
            radius: "25,362 km",
            moons: "27"
        },

        neptune: {
            name: "Neptune",
            description: "Neptune is the farthest planet from the Sun.",
            distance: "4.5B km",
            radius: "24,622 km",
            moons: "14"
        }

    };


    const planet = planetData[name];


    document.getElementById("planet-detail-image").src =
        planetsImages[name];


    document.getElementById("planet-detail-name").textContent =
        planet.name;


    document.getElementById("planet-detail-description").textContent =
        planet.description;


    document.getElementById("planet-distance").textContent =
        planet.distance;


    document.getElementById("planet-radius").textContent =
        planet.radius;


    document.getElementById("planet-moons").textContent =
        planet.moons;

}


//part2
async function getTodayInSpace() {

    const response = await fetch(
        "https://api.nasa.gov/planetary/apod?api_key=gH3pbZWsCNSsldLPUWaVxeB4ab78WqyZeMIhS84g"
    );

    const data = await response.json();

    displayTodayInSpace(data);
}

function displayTodayInSpace(data) {


    if (!data.url) {
        console.log("No image data found");
        return;
    }

    document.getElementById("apod-image").src = data.url;

    document.getElementById("apod-title").textContent = data.title;

    document.getElementById("apod-date-detail").textContent = data.date;

    document.getElementById("apod-date").textContent =
        `Astronomy Picture of the Day - ${data.date}`;

    document.getElementById("apod-explanation").textContent =
        data.explanation;

    document.getElementById("apod-copyright").textContent =
        data.copyright ? `© ${data.copyright}` : "© NASA";
}
getTodayInSpace();
const dateInput = document.getElementById("apod-date-input");
const loadDateBtn = document.getElementById("load-date-btn");


loadDateBtn.addEventListener("click", function() {

    const selectedDate = dateInput.value;

    if (selectedDate) {
        getAPODByDate(selectedDate);
    }

});
async function getAPODByDate(date) {

    try {

        const response = await fetch(
            `https://api.nasa.gov/planetary/apod?api_key=gH3pbZWsCNSsldLPUWaVxeB4ab78WqyZeMIhS84g&date=${date}`
        );


        const data = await response.json();


        displayTodayInSpace(data);


    } catch (error) {

        console.error(error);

    }

}
document.getElementById("today-apod-btn")
    .addEventListener("click", function() {

        getTodayInSpace();

    });
// part3

async function getLaunches() {

    try {

        const response = await fetch(
            "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10"
        );

        const data = await response.json();

        displayFeaturedLaunch(data.results[0]);

        displayLaunches(data.results);

    } catch (error) {

        console.error("Launches Error:", error);

    }
}

function displayLaunches(launches) {

    const grid = document.getElementById("launches-grid");

    grid.innerHTML = "";


    launches.forEach((launch) => {


                grid.innerHTML += `

        <div class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">

            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">

              ${
    launch.image?.image_url
    ?
    `<img src="${launch.image.image_url}" class="w-full h-full object-cover">`
    :
    `<i class="fas fa-rocket text-5xl text-slate-700"></i>`
}

            </div>


            <div class="p-5">

                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400">
                    ${launch.name}
                </h4>


                <p class="text-sm text-slate-400 mb-3">
                    🚀 ${
                        launch.launch_service_provider?.name || "Unknown"
                    }
                </p>


                <div class="space-y-2 text-sm">

                    <p>
                    📅 ${new Date(launch.net).toLocaleDateString()}
                    </p>


                    <p>
                    ⏰ ${new Date(launch.net).toLocaleTimeString()}
                    </p>


                    <p>
                    🚀 ${
                        launch.rocket?.configuration?.full_name || "Unknown"
                    }
                    </p>


                    <p>
                    📍 ${
                        launch.pad?.location?.name || "Unknown"
                    }
                    </p>


                </div>


            </div>

        </div>

        `;

    });

}


getLaunches();function displayFeaturedLaunch(launch) {

    const featured = document.getElementById("featured-launch");

    featured.innerHTML = `

    <div class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden">

        <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">

            <div>

                <span class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold">
                    Featured Launch
                </span>


                <h3 class="text-3xl font-bold mt-4 mb-4">
                    ${launch.name}
                </h3>


                <p class="text-slate-400 mb-4">
                    🚀 ${
                        launch.launch_service_provider?.name || "Unknown"
                    }
                </p>


                <div class="grid grid-cols-2 gap-4 mb-6">


                    <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400">
                            Launch Date
                        </p>

                        <p class="font-semibold">
                            ${new Date(launch.net).toLocaleDateString()}
                        </p>
                    </div>


                    <div class="bg-slate-900/50 rounded-xl p-4">
                        <p class="text-xs text-slate-400">
                            Location
                        </p>

                        <p class="font-semibold text-sm">
                            ${
                            launch.pad?.location?.name || "Unknown"
                            }
                        </p>
                    </div>


                </div>


                <p class="text-slate-300">
                    ${
                    launch.mission?.description ||
                    "No mission description available."
                    }
                </p>


            </div>



            <div class="rounded-2xl overflow-hidden bg-slate-900/50 flex items-center justify-center min-h-[400px]">


                ${
                launch.image?.image_url
                ?
                `<img src="${launch.image.image_url}" class="w-full h-full object-cover">`
                :
                `<i class="fas fa-rocket text-9xl text-slate-700"></i>`
                }


            </div>


        </div>

    </div>

    `;

}