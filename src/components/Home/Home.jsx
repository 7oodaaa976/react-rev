import Card from "../Card/Card";

Card;
export default function Home() {
  return (
    <div className="container min-vh-100 d-flex justify-content-center align-items-center  ">
      <div className="row g-5">
        <Card  title ='first card' fs="40px" color="red" />
        <Card  title ='sec card'  fs="30px" color="blue" />
        <Card  title ='third card' fs="25px" color="green" />
        <Card  title ='forth card' fs="25px" color="#eeaa12" />
        <Card  title ='fivth card' fs="25px" color="#aee123 " />
        <Card  title ='six card' fs="25px" color="#eeaea1 " />
      </div>
    </div>
  );
}
