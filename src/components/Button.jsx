import {styled} from "styled-components";

const Button = styled.button`
  padding: 1rem 2rem;
  font-weight: 600;
  text-transform: uppercase;
  color: #1f2937;
  background-color: #f0b322;
  border-radius: 6px;
  border: none;
  &:hover {
    background-color: #f0920e;
  }
`;

export default Button;

export function MyButton({ children, ...rest }) {
    return (<button className="px-4 py-8 uppercase text-stone-900 font-semibold bg-amber-400 rounded hover:bg-amber-500" {...rest}>{children}</button>);
}
