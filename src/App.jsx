import { Container, Alert, Box, Typography, AppBar, Toolbar } from '@mui/material';
import { TeamProvider, useTeam } from './contexts/TeamContext';
import TeamCard from './components/TeamCard';
import SearchBar from './components/SearchBar';

const Dashboard = () => {
    const { state } = useTeam();

    return (
        <Box sx={{ bgcolor: '#f1f5f9', minHeight: '100vh', pb: 5 }}>
            <AppBar position="static" sx={{ mb: 5, bgcolor: '#0f172a' }}>
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ fontWeight: '500' }}>
                        Enciclopédia do Futebol
                    </Typography>
                </Toolbar>
            </AppBar>

            <Container maxWidth="sm">
                <SearchBar />

                {state.erro && (
                    <Alert severity="error" sx={{ mb: 3, borderRadius: 2 }}>
                        {state.erro}
                    </Alert>
                )}

                <TeamCard />
            </Container>
        </Box>
    );
};

const App = () => {
    return (
        <TeamProvider>
            <Dashboard />
        </TeamProvider>
    );
};

export default App;