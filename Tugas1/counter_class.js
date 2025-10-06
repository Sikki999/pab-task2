// Counter Component (Class)
class Counter extends React.Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    handleIncrement = () => {
        this.setState({ count: this.state.count + 1 });
    };

    handleDecrement = () => {
        this.setState({ count: this.state.count - 1 });
    };

    render() {
        return (
            <div style={{ textAlign: "center", marginTop: "20px" }}>
                <h1>Pengenalan React Tingkat Dasar</h1>
                <h2>Counter</h2>
                <h3>{this.state.count}</h3>
                <button onClick={this.handleDecrement} style={{ marginRight: "10px" }}>-1</button>
                <button onClick={this.handleIncrement}>+1</button>
            </div>
        );
    }
}

// App Component
const MyApp = () => {
    return (
        <div>
            <Counter />
        </div>
    );
};

const myElement = <MyApp />;
const myApp = myElement;

ReactDOM.createRoot(document.getElementById('root')).render(myApp);
