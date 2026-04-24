import { createContext, useReducer, useContext } from 'react';

const TeamContext = createContext();

const initialState = {
    time: null,
    erro: '',
    carregando: false
};

const teamReducer = (state, action) => {
    switch (action.type) {
        case 'BUSCA_INICIADA':
            return { ...state, carregando: true, erro: '', time: null };
        case 'BUSCA_SUCESSO':
            return { ...state, carregando: false, time: action.payload, erro: '' };
        case 'BUSCA_ERRO':
            return { ...state, carregando: false, erro: action.payload, time: null };
        case 'LIMPAR_BUSCA':
            return initialState;
        case 'ERRO_VALIDACAO':
            return { ...state, erro: action.payload };
        default:
            return state;
    }
};

export const TeamProvider = ({ children }) => {
    const [state, dispatch] = useReducer(teamReducer, initialState);

    return (
        <TeamContext.Provider value={{ state, dispatch }}>
            {children}
        </TeamContext.Provider>
    );
};

export const useTeam = () => {
    return useContext(TeamContext);
};