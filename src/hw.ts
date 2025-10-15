interface Astronaut {
    isInSpace: boolean;
    experienceYears: number;
    assistantRobot: Robot;
    missions: string[];
}

type Robot = {
    model: string;
}

const astronaut1: Astronaut = {
  isInSpace: true,
  experienceYears: 5,
  assistantRobot: { model: "XR-12" },
  missions: ["Выход в открытый космос", "Ремонт спутника"]
};

const astronaut2: Astronaut = {
  isInSpace: false,
  experienceYears: 3,
  assistantRobot: { model: "BT-47" },
  missions: ["Посадка на Луну"]
};

console.log("Первый астронавт:", astronaut1);
console.log("Второй астронавт:", astronaut2);