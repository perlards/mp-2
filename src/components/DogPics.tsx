import styled from "styled-components";
import type {Dog} from "../interfaces/Dog.ts";

const AllCharsDiv=styled.div`
    display: flex;
    flex-flow: row wrap;    
    justify-content: space-evenly;
    background-color: bisque;
`;

const SingleCharDiv=styled.div<{status: string}>`
    display: flex;
    flex-direction: column;   
    justify-content: center;
    max-width: 30%;
    padding: 2%;
    margin: 1%;
    background-color: ${(props)=>(props.status === "Alive" ? 'darkorange' : 'black')};
    color: ${(props) => (props.status !== "Alive" ? 'white' : 'black')};
    border: 3px darkred solid;
    font: italic small-caps bold calc(2px + 1vw) Papyrus, fantasy;
    text-align: center;
`;

export default function Dogs(props : { data:Dog[] } ){
    return (
        <AllCharsDiv >
            {
                props.data.map((dog: Dog) =>
                    <SingleCharDiv key={dog.id} status={"Alive"}>
                        <h1>{dog.breed}</h1>
                        <img src={dog.image} alt={`image of ${dog.breed}`} />
                        <p>ID: {dog.id}</p>

                    </SingleCharDiv>
                )
            }
        </AllCharsDiv>
    );
}
