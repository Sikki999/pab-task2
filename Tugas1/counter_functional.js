// Counter Component (Functional)
const Counter = () => {
    const [count, setCount] = React.useState(0);

    const handleIncrement = () => {
        setCount(count + 1);
    };

    const handleDecrement = () => {
        setCount(count - 1);
    };

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h1>Pengenalan React Tingkat Dasar</h1>
            <h2>Counter</h2>
            <h3>{count}</h3>
            <button onClick={handleDecrement} style={{ marginRight: "10px" }}>-1</button>
            <button onClick={handleIncrement}>+1</button>
        </div>
    );
};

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
