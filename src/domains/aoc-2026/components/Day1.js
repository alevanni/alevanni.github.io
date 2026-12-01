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
        const response = await fetch('https://alevanni.github.io/src/domains/aoc-2026/inputs/day-1.txt');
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
            


        },
        part2() {
            
        },

    }
}