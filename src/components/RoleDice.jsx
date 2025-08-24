import styled from 'styled-components';


const RoleDice = ({ currentDice, roleDice}) => {

  return (
    <DiceContainer>
        <div className='dice' onClick={roleDice}>
            <img src={`/images/Dicee/dice_${currentDice}.png`} alt="dice 1" />
        </div>
        <p>Click on Dice to roll</p>
        
    </DiceContainer>
  )
}

const DiceContainer = styled.div`
    margin-top: 48px;
    display: flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;

    .dice{
        cursor: pointer;
    }
`;
export default RoleDice