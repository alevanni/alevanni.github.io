import { onMounted, ref } from "https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js";

export const Day1 = {
    name: 'Dusty Shed',

    data() {
        return {
            exampleInput: ("57\n57\n55\n57\n76\n78\n57\n45\n43\n78\n43\n76\n43\n78\n57\n45\n57\n76\n43\n43\n76").split('\n'),
            solution: 0,
            input: "",
            dialNumbers: 100,
            name: 'Dusty Shed',
        }
    },
    async mounted() {
        const response = await fetch('/src/domains/aoc-2026/inputs/day-1.txt');
        this.input = await response.text();
    },
    template: `<div><h1>{{this.name}}</h1>
    <div><div class="row" v-for="row in exampleInput">{{row}}</div></div> 
    <div><button class="btn" @click="part1()">part 1</button> <button class="btn" @click="part2()">part 2</button></div>
    <div><h2 class="solution-h2">Solution: {{solution}}</h2>
        
    </div>
    </div>`,
    methods: {
        part1() {
            let max = [];
            let maxIds = [];
            let ids = this.input.split('\n');
            let counts = {};
            for (let i = 0; i < ids.length; i++) {
                // It's the first time i encounter that id
                if (ids.indexOf(ids[i]) == i) {
                    counts[ids[i]] = 1;
                }
                else { // it's at least the second apparition
                    counts[ids[i]] = counts[ids[i]] + 1;
                }

            }
           
            for (let j = 0; j < 3; j++) {
                max[j] = Math.max(...Object.values(counts));
                maxIds[j] = Object.keys(counts)[Object.values(counts).indexOf(max[j])];
                delete counts[maxIds[j]];
            }

            this.solution = maxIds[0] * maxIds[1] * maxIds[2];

        },
        part2() {
            let min = [];
            let minIds = [];
            let ids = this.input.split('\n');
            let counts = {};
            for (let i = 0; i < ids.length; i++) {
                // It's the first time i encounter that id
                if (ids.indexOf(ids[i]) == i) {
                    counts[ids[i]] = 1;
                }
                else { // it's at least the second apparition
                    counts[ids[i]] = counts[ids[i]] + 1;
                }
            }

            for (let j = 0; j < 3; j++) {
                min[j] = Math.min(...Object.values(counts));
                minIds[j] = Object.keys(counts)[Object.values(counts).indexOf(min[j])];
                delete counts[minIds[j]];
            }

            this.solution = minIds[0] * minIds[1] * minIds[2];

        },

    }
}