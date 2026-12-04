import React, { Component } from 'react';

// Définition des props
interface CounterProps {}

// Définition du state
interface CounterState {
    count: number;
}

// Création du composant Counter
class Counter extends Component<CounterProps, CounterState> {

    // Initialisation du state
    state: CounterState = {
        count: 0
    };

    // Fonction pour incrémenter le compteur
    increment = (): void => {
        this.setState({
            count: this.state.count + 1
        });
    };

    // Affichage du composant
    render() {
        return (
            <div>
                <p>Count : {this.state.count}</p>

                <button onClick={this.increment}>
                    Increment
                </button>
            </div>
        );
    }
}

// Exportation du composant
export default Counter;