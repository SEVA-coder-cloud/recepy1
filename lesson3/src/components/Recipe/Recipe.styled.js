import styled from 'styled-components';

export const Card = styled.div`
  width: 320px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  background-color: #fff;

  &:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
`;


export const Image = styled.img`
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

export const InfoList = styled.div`
  padding: 16px;
`;
