import React from "react";
import Osc from './Osc'

// new AudioContext instance started:
let actx = new AudioContext();

// audio output defined:
let out = actx.destination;

// oscillator and gain created:
let osc1 = actx.createOscillator();
let gain1 = actx.createGain();

// creating filter
let filter = actx.createBiquadFilter()

// oscillator connected to gain:
osc1.connect(gain1);

// once filter is created, gain1 connects to filter and filter connects to out:
gain1.connect(filter)
filter.connect(out)

const CTX = React.createContext()
export { CTX };

let nodes = [];

export function reducer(state, action) {
    let { id, value, note, freq } = action.payload || {};
    switch (action.type) {
        case 'MAKE_OSC':
            const newOsc = new Osc(actx, 'sawtooth', freq, 0, null, gain1)
            nodes.push(newOsc)
            return {...state}
        case 'KILL_OSC':
            let newNodes = []
            nodes.forEach(node => {
                if(Math.round(node.osc.frequency.value) === Math.round(freq)){
                    node.stop()
                } else {
                    newNodes.push(node)
                }
            })
            nodes = newNodes
            console.log('kill osc note and freq', note, freq);
            return {...state}
        case 'START_OSC':
            osc1.start()
            return { ...state};
        case 'STOP_OSC':
            osc1.stop()
            return { ...state };
        case 'CHANGE_OSC1':
            osc1[id].value = value
            return { ...state, osc1Settings: { ...state.osc1Settings, [id]: value } }
        case 'CHANGE_OSC1_TYPE':
            osc1.type = id;
            return { ...state, osc1Settings: { ...state.osc1Settings, type: id } }
        case 'CHANGE_FILTER':
            filter[id].value = value;
            return { ...state, filterSettings: { ...state.filterSettings, [id]: value } }
        case 'CHANGE_FILTER_TYPE':
            filter.type = id;
            return { ...state, filterSettings: { ...state.filterSettings, type: id } }
        default:
            console.log('reducer error. action: ', action);
            return { ...state };
    }
}

export default function Store(props) {
    const stateHook = React.useReducer(reducer, {
        osc1Settings: {
            frequency: osc1.frequency.value,
            detune: osc1.detune.value,
            type: osc1.type
        },
        filterSettings: {
            frequency: filter.frequency.value,
            detune: filter.detune.value,
            type: filter.type,
            Q: filter.Q.value,
            gain: filter.gain.value
        }
    })
    return <CTX.Provider value={stateHook}>{props.children}</CTX.Provider>
}