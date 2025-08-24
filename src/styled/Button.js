import styled from "styled-components";

export const Button = styled.button`
background-color: black;
color: white;
border-radius: 5px;
padding: 10px 18px;
min-width: 220px;
border: none;
font-size: 16px;
cursor: pointer;
transition: 0.3s background ease-in;
border: 1px solid transparent;
gap: 5px;

&:hover{
    background-color: white;
    border: 1px solid black;
    color: black;
    transition: 0.2s background ease-in;
}
`;

export const OutlineButton = styled(Button)`
background-color: white;
border: 1px solid black;
color: black;

&:hover{
    background-color: black;
    border: 1px solid transparent;
    color: white;
}
`;