import { Card, CardContent, CardMedia, Typography, Box, Chip } from '@mui/material';
import { useTeam } from '../contexts/TeamContext';

const TeamCard = () => {
    const { state } = useTeam();
    const { time } = state;

    if (!time) return null;

    return (
        <Card sx={{ mt: 4, boxShadow: 3, borderRadius: 2, border: 'none' }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', pt: 4, pb: 2, bgcolor: '#f8f9fa' }}>
                <CardMedia
                    component="img"
                    image={time.strBadge}
                    alt={time.strTeam}
                    sx={{ width: 160, height: 160, objectFit: 'contain' }}
                />
            </Box>
            <CardContent sx={{ textAlign: 'center', p: 4 }}>
                <Typography variant="h4" component="div" sx={{ fontWeight: '700', mb: 1 }}>
                    {time.strTeam}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                    Fundado em {time.intFormedYear} | {time.strCountry}
                </Typography>

                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 4, flexWrap: 'wrap' }}>
                    <Chip label={time.strLeague} variant="outlined" size="small" />
                    <Chip label={time.strStadium} variant="outlined" size="small" />
                </Box>

                <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'justify', lineHeight: 1.8 }}>
                    {time.strDescriptionPT || time.strDescriptionEN || 'Informações detalhadas não disponíveis.'}
                </Typography>
            </CardContent>
        </Card>
    );
};

export default TeamCard;