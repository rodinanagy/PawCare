import React from 'react';
import styled from 'styled-components';

const ItemContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: #fff;
  border-radius: 14px;
  cursor: pointer;
  margin-bottom: 8px;
  transition: background 0.15s ease;

  &:hover {
    background: #fdf6ef;
  }
`;

const ItemLabel = styled.span`
  font-size: 15px;
  color: #1a1a1a;
`;

const Chevron = styled.span`
  color: #ccc;
  font-size: 18px;
  line-height: 1;
`;

const SettingsItem = ({ label, onClick }) => (
  <ItemContainer onClick={onClick}>
    <ItemLabel>{label}</ItemLabel>
    <Chevron>›</Chevron>
  </ItemContainer>
);

export default SettingsItem;
