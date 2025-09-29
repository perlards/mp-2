import DogPics from "./components/DogPics.tsx";
import styled from "styled-components";
import {useEffect, useState} from "react";
import type {Dog} from "./interfaces/Dog.ts";

const ParentDiv=styled.div`
    width: 80vw;
    margin: auto;
    border: 5px darkgoldenrod solid;
`;

export default function App(){

    // useState Hook to store Data.
    const [data, setData] = useState<Dog[]>([]);

    // useEffect Hook for error handling and re-rendering.
    useEffect(() => {
        async function fetchData(): Promise<void> {
            const rawData = await fetch("https://dog.ceo/api/breed/hound/images/random/10");
            const jsonData = await rawData.json();

            const results: Dog[] = jsonData.message.map((url: string, index: number) => {
              const breedMatch = url.split('/')[4]; // extracts breed like "hound-afghan"
              return {
                  id: index + 1,
                  breed: breedMatch,
                  image: url
              };
          });

            setData(results);
        }
        fetchData()
            .then(() => console.log("Data fetched successfully"))
            .catch((e: Error) => console.log("There was the error: " + e));
    }, [data.length]);

    return(
        <ParentDiv>
          <h1>pups 🐕</h1>
            <DogPics data={data}/>
        </ParentDiv>
    )
}
