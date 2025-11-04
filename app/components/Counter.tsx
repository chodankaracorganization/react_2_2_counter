"use client";

import { Component } from "react";

interface CounterState {
  count: number;
}

class Counter extends Component<{}, CounterState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  increment = () => {
    this.setState((previousValue) => ({
      count: previousValue.count + 1,
    }));
  };

  decrement = () => {
    this.setState((previousValue) => ({
      count: previousValue.count - 1,
    }));
  };
  render() {
    return (
      <div className="flex flex-col items-center gap-6">
        <div className="text-6xl font-bold text-white">{this.state.count}</div>
        <div className="flex gap-4">
          <button
            className="px-6 py-3 bg-green-500 hover:bg-green-600 text-black rounded-lg font-semibold transition-colors duration-200 shadow-lg "
            onClick={this.increment}
          >
            Increase
          </button>
          <button
            className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-colors duration-200 shadow-lg"
            onClick={this.decrement}
          >
            Decrease
          </button>
        </div>
      </div>
    );
  }
}

export default Counter;
