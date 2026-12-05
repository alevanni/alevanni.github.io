import { onMounted, ref } from "https://unpkg.com/vue@3/dist/vue.esm-browser.prod.js";

export const Day2
 = {
    name: 'Fulminating Farmland',

    data() {
        return {
            exampleInput: ("roygbvroygbvroygbv").split('\n'),
            solution: 0,
            input: "",
            name: 'Fulminating Farmland',
        }
    },
    async mounted() {
        const response = await fetch('/src/domains/aoc-2026/inputs/day-2.txt');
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
            const TYPES_NUMBER = 6;
            let distance = 0;
            
            const TYPES = { 
                      r: {value: 1, distance: 5},
                      o: {value: 2, distance: 4},
                      y: {value: 3, distance: 3},
                      g: {value: 4, distance: 2},
                      b: {value: 5, distance: 1},
                      v: {value: 6, distance: 0},
                    }
                let current = "r";
                let next;
                
                for (let i=0; i<this.input.length; i++) {
                    next = this.input[i];
                    //console.log(next);
                    // usa l'operatore ternario
                    if (TYPES[next]["value"]<=TYPES[current]["value"]) {
                        distance = distance + TYPES[next]["value"] + TYPES[current]["distance"];
                    }
                    else {
                        distance = distance + (TYPES[next]["value"] - TYPES[current]["value"]);
                    }
                    current = next; 
                    
                }
                this.solution = distance;
        },
        part2() {
            let auxInput = this.input;
            let distance = 0;
            const TYPES = { 
                      r: {value: 1, furthest: ["r", "v", "b", "g", "y", "o"], distance:6},
                      o: {value: 2, furthest: ["o", "r", "v", "b", "g", "y"], distance: 4},
                      y: {value: 3, furthest: ["y", "o", "r", "v", "b", "g"], distance: 3},
                      g: {value: 4, furthest: ["g", "y", "o", "r", "v", "b"], distance: 2},
                      b: {value: 5, furthest: ["b", "g", "y", "o", "r", "v"], distance: 1},
                      v: {value: 6, furthest: ["v", "b", "g", "y", "o", "r"], distance: 0},
                    }
                let current = "r";
                let next;
                for (let i=0; i<this.input.length; i++) {
                    // we look for the furthest
                    for (let j=0; j<6; j++) {
                        if (auxInput.indexOf(TYPES[current]["furthest"][j]) !== -1) {
                            next = TYPES[current]["furthest"][j];
                            distance = distance + 6 - j;
                            auxInput = auxInput.slice(0, auxInput.indexOf(TYPES[current]["furthest"][j]) ) + auxInput.slice(auxInput.indexOf(TYPES[current]["furthest"][j])+1)
                            current = next;    
                            j = 6;
                        }
                        
                    }
                }
                this.solution = distance;
        },

    }
}