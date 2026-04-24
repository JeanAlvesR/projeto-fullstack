import { useState } from 'react';
import { TextField, Button, Box, CircularProgress } from '@mui/material';
import { useTeam } from '../contexts/TeamContext';

const SearchBar = () => {
    const { state, dispatch } = useTeam();
    const [termoBusca, setTermoBusca] = useState('');

    const pesquisarTime = async (evento) => {
        evento.preventDefault();

        if (!termoBusca.trim()) {
            dispatch({ type: 'ERRO_VALIDACAO', payload: 'Por favor, informe o nome do clube.' });
            return;
        }

        dispatch({ type: 'BUSCA_INICIADA' });

        try {
            const resposta = await fetch(`https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=${termoBusca}`);

            if (!resposta.ok) throw new Error('Falha de comunicação com o servidor.');

            const dados = await resposta.json();

            if (!dados.teams || dados.teams.length === 0) {
                throw new Error('Nenhum clube encontrado com este nome.');
            }

            dispatch({ type: 'BUSCA_SUCESSO', payload: dados.teams[0] });
        } catch (err) {
            dispatch({ type: 'BUSCA_ERRO', payload: err.message });
        }
    };

    const limparBusca = () => {
        setTermoBusca('');
        dispatch({ type: 'LIMPAR_BUSCA' });
    };

    return (
        <Box component="form" onSubmit={pesquisarTime} sx={{ p: 4, bgcolor: 'white', borderRadius: 2, boxShadow: 1, mb: 3 }}>
            <TextField
                fullWidth
                variant="outlined"
                label="Nome do Clube"
                placeholder="Ex: Corinthians, Manchester City, Barcelona"
                value={termoBusca}
                onChange={(e) => setTermoBusca(e.target.value)}
                disabled={state.carregando}
                sx={{ mb: 3 }}
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                    variant="contained"
                    type="submit"
                    fullWidth
                    disabled={state.carregando}
                    sx={{ py: 1.5, bgcolor: '#1976d2' }}
                >
                    {state.carregando ? <CircularProgress size={24} color="inherit" /> : 'Pesquisar'}
                </Button>
                <Button
                    variant="outlined"
                    type="button"
                    fullWidth
                    onClick={limparBusca}
                    disabled={state.carregando}
                    sx={{ py: 1.5 }}
                >
                    Limpar
                </Button>
            </Box>
        </Box>
    );
};

export default SearchBar;