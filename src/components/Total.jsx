const Total = ({ parts }) => {
    const totalExercises = parts.reduce(
  (accumulator, currentValue) => accumulator + currentValue.exercises,0);
  return (
    <>
      <p>
        <h4>total of {totalExercises} exercises</h4>
      </p>
    </>
  );
};

export default Total;
