const Header = ({ course }) => <h1>{course}</h1>;

const Part = ({ part }) => (
    <p>
        {part.name} {part.exercises}
    </p>
);

const Content = ({ parts }) => {
    return (
        <>
            {parts.map((part, index) => {
                return <Part key={index} part={part} />;
            })}
        </>
    );
};

const Total = ({ total }) => {
    return <p>Number of exercises {total}</p>;
};

const App = () => {
    const course = {
        name: "Half Stack application development",
        parts: [
            {
                name: "Fundamentals of React",
                exercises: 10,
            },
            {
                name: "Using props to pass data",
                exercises: 7,
            },
            {
                name: "State of a component",
                exercises: 14,
            },
        ],
    };

    const total = course.parts.reduce((acc, curr) => acc + curr.exercises, 0);
    return (
        <div>
            <Header course={course.name}></Header>
            <Content parts={course.parts} />
            <Total total={total} />
        </div>
    );
};

export default App;
