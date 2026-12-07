import { onMounted, ref } from "https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js";

export const Day3
    = {
    name: 'Foggy Forest',

    data() {
        return {
            exampleInput: ("#######\n#######\n#######\n#######\n#######\n#######\n#######").split('\n'),
            solution: 0,
            input: "",
            name: 'Foggy Forest',
        }
    },
    async mounted() {
        const response = await fetch('/src/domains/aoc-2026/inputs/day-3.txt');
        this.input = (await response.text()).split('\n');
    },
    template: `<div><h1>{{this.name}}</h1>
    <div><div class="row" v-for="row in exampleInput"><div v-for="place in row" class="centered-char">{{place}}</div></div></div> 
    <div><button class="btn" @click="part1()">part 1</button> <button class="btn" @click="part2()">part 2</button></div>
    <div><h2 class="solution-h2">Solution: {{solution}}</h2>
        
    </div>
    </div>`,
    methods: {

        part1() {
            let squares = 0;
            for (let i = 0; i < this.input.length - 1; i++) {
                for (let j = 0; j < this.input[i].length - 1; j++) {

                    if (this.input[i][j] == "#") {
                        // we found a tree do we look for squares

                        let maxWidth = Math.min(this.input[i].length - j, this.input.length - i);

                        for (let k = 1; k < maxWidth; k++) {
                            if (this.input[i][j + k] == "#" && this.input[i + k][j] == "#" && this.input[i + k][j + k] == "#") {
                                squares = squares + 1;
                            }
                        }
                    }
                }

            }
            this.solution = squares;
        },
        part2() {
            let squares = 0;
            let side = this.input.length
            for (let i = 0; i < this.input.length - 1; i++) {
                for (let j = 0; j < this.input[i].length - 1; j++) {

                    if (this.input[i][j] == "#") {
                        // we found a tree do we look for squares
                        for (let sumXY = 1; sumXY <= side - 1; sumXY++) {
                            let maxY = Math.min(side - j, sumXY)
                            for (let y = 1; y <= sumXY; y++) {
                                let x = sumXY - y;
                                if (i + x < side && j + y < side && i + x + y < side && j + y - x < side && i + y < side && j - x >= 0) {
                                    if (this.input[i + x][j + y] == "#" && this.input[i + x + y][j + y - x] == "#" && this.input[i + y][j - x] == "#") {
                                        squares = squares + 1;
                                    }
                                }
                            }
                        }
                    }
                }
            }
            this.solution = squares;
        },

    }
}