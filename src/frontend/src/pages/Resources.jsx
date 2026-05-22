import { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  TextField,
  MenuItem,
  Grid,
  Fade,
  Grow,
  InputAdornment,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import {
  Search as SearchIcon,
  FilterList as FilterIcon,
  MeetingRoom as RoomIcon,
  Science as LabIcon,
  Event as EventIcon,
  CheckCircle as AvailableIcon,
  Cancel as UnavailableIcon,
  Add as AddIcon,
} from '@mui/icons-material';
import { toast } from 'react-toastify';
import { resourceAPI } from '../services/api';
import { useThemeStore } from '../store/themeStore';
import { useAuthStore } from '../store/authStore';

const resourceTypes = [
  { value: '', label: 'All Types' },
  { value: 'classroom', label: 'Classroom', icon: <RoomIcon /> },
  { value: 'laboratory', label: 'Laboratory', icon: <LabIcon /> },
  { value: 'auditorium', label: 'Auditorium', icon: <EventIcon /> },
];

const defaultResourceForm = {
  name: '',
  type: 'classroom',
  capacity: '',
  location: '',
  building: '',
  floor: '',
  description: '',
  amenities: '',
  is_available: 'true',
  requires_approval: 'true',
};

const getResourceIcon = (type) => {
  const resourceType = resourceTypes.find((r) => r.value === type);
  return resourceType?.icon || <RoomIcon />;
};

function Resources() {
  const { mode } = useThemeStore();
  const { user } = useAuthStore();
  const [resources, setResources] = useState([]);
  const [filters, setFilters] = useState({
    type: '',
    search: '',
  });
  const [createOpen, setCreateOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formValues, setFormValues] = useState(defaultResourceForm);

  const canManageResources = ['coordinator', 'admin'].includes(user?.role);

  useEffect(() => {
    fetchResources();
  }, [filters]);

  const fetchResources = async () => {
    try {
      const params = {};
      if (filters.type) params.type = filters.type;

      const response = await resourceAPI.getAll({ ...params, limit: 100 });
      let filteredResources = response.resources || [];

      if (filters.search) {
        const searchTerm = filters.search.toLowerCase();
        filteredResources = filteredResources.filter((resource) =>
          resource.name.toLowerCase().includes(searchTerm) ||
          resource.location?.toLowerCase().includes(searchTerm) ||
          resource.building?.toLowerCase().includes(searchTerm)
        );
      }

      setResources(filteredResources);
    } catch (error) {
      console.error('Error fetching resources:', error);
      toast.error(error.response?.data?.message || 'Failed to load resources');
    }
  };

  const handleCreateResource = async () => {
    try {
      setSaving(true);

      const amenities = formValues.amenities
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean);

      await resourceAPI.create({
        name: formValues.name.trim(),
        type: formValues.type,
        capacity: formValues.capacity === '' ? undefined : Number(formValues.capacity),
        location: formValues.location.trim(),
        building: formValues.building.trim(),
        floor: formValues.floor.trim(),
        description: formValues.description.trim(),
        amenities,
        is_available: formValues.is_available === 'true',
        requires_approval: formValues.requires_approval === 'true',
      });

      toast.success('Resource created successfully');
      setCreateOpen(false);
      setFormValues(defaultResourceForm);
      fetchResources();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create resource');
    } finally {
      setSaving(false);
    }
  };

  const glassStyle = {
    background: 'linear-gradient(140deg, rgba(8, 12, 20, 0.74) 0%, rgba(14, 22, 34, 0.62) 100%)',
    backdropFilter: 'blur(18px)',
    borderRadius: '20px',
    border: '1px solid transparent',
    boxShadow: '0 14px 40px rgba(0,0,0,0.45)',
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 } }}>
      <Fade in timeout={600}>
        <Box sx={{ mb: 4, display: 'flex', alignItems: { xs: 'stretch', md: 'center' }, justifyContent: 'space-between', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
          <Box>
            <Typography variant="h3" fontWeight="bold" gutterBottom>
              SRM Resources
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Browse the university blocks, classrooms, auditoriums and event spaces that can be booked.
            </Typography>
          </Box>

          {canManageResources && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => setCreateOpen(true)}
              sx={{ alignSelf: { xs: 'flex-start', md: 'center' } }}
            >
              Add Resource
            </Button>
          )}
        </Box>
      </Fade>

      <Fade in timeout={800}>
        <Card sx={{ ...glassStyle, p: 3, mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <FilterIcon sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="h6" fontWeight="bold">
              Filters
            </Typography>
          </Box>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                label="Search"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                placeholder="Search by name, location or building"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    background: mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.5)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '12px',
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                select
                label="Type"
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    background: mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.5)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '12px',
                  },
                }}
              >
                {resourceTypes.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {option.icon}
                      {option.label}
                    </Box>
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
        </Card>
      </Fade>

      <Grid container spacing={3}>
        {resources.length === 0 ? (
          <Grid item xs={12}>
            <Fade in timeout={1000}>
              <Card sx={{ ...glassStyle, p: 6, textAlign: 'center' }}>
                <Typography variant="h6" color="text.secondary">
                  No resources found
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                  Try adjusting your filters or add a new resource.
                </Typography>
              </Card>
            </Fade>
          </Grid>
        ) : (
          resources.map((resource, index) => (
            <Grid item xs={12} sm={6} lg={4} key={resource._id}>
              <Grow in timeout={600 + (index % 9) * 100}>
                <Card
                  sx={{
                    ...glassStyle,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: mode === 'dark'
                        ? '0 12px 40px 0 rgba(0, 0, 0, 0.5)'
                        : '0 12px 40px 0 rgba(31, 38, 135, 0.25)',
                    },
                  }}
                >
                  <Box sx={{ position: 'absolute', inset: 0, background: 'transparent' }} />

                  <CardContent sx={{ p: 3, position: 'relative', zIndex: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '15px',
                          background: 'rgba(255,255,255,0.06)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'primary.main',
                        }}
                      >
                        {getResourceIcon(resource.type)}
                      </Box>
                      <Chip
                        icon={resource.is_available ? <AvailableIcon /> : <UnavailableIcon />}
                        label={resource.is_available ? 'Available' : 'Unavailable'}
                        size="small"
                        sx={{
                          background: 'rgba(255,255,255,0.06)',
                          color: '#dbe7f5',
                          fontWeight: 'bold',
                        }}
                      />
                    </Box>

                    <Typography variant="h5" fontWeight="bold" gutterBottom>
                      {resource.name}
                    </Typography>

                    <Chip
                      label={resource.type.replace('_', ' ').toUpperCase()}
                      size="small"
                      sx={{
                        mb: 2,
                        background: 'rgba(255,255,255,0.06)',
                        color: '#dbe7f5',
                        fontWeight: 'bold',
                      }}
                    />

                    <Box sx={{ mt: 2, pt: 2, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                      <Grid container spacing={1}>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">
                            Capacity
                          </Typography>
                          <Typography variant="body1" fontWeight="600">
                            {resource.capacity || 'N/A'}
                          </Typography>
                        </Grid>
                        <Grid item xs={6}>
                          <Typography variant="caption" color="text.secondary">
                            Building
                          </Typography>
                          <Typography variant="body1" fontWeight="600">
                            {resource.building || 'N/A'}
                          </Typography>
                        </Grid>
                        <Grid item xs={12}>
                          <Typography variant="caption" color="text.secondary">
                            Location
                          </Typography>
                          <Typography variant="body1" fontWeight="600">
                            {resource.location || 'N/A'}
                          </Typography>
                        </Grid>
                        {resource.floor && (
                          <Grid item xs={12}>
                            <Typography variant="caption" color="text.secondary">
                              Floor
                            </Typography>
                            <Typography variant="body1" fontWeight="600">
                              {resource.floor}
                            </Typography>
                          </Grid>
                        )}
                      </Grid>
                    </Box>
                  </CardContent>
                </Card>
              </Grow>
            </Grid>
          ))
        )}
      </Grid>

      <Dialog open={createOpen} onClose={() => setCreateOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>Add Resource</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ pt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Resource Name"
                value={formValues.name}
                onChange={(e) => setFormValues({ ...formValues, name: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Type"
                value={formValues.type}
                onChange={(e) => setFormValues({ ...formValues, type: e.target.value })}
              >
                {resourceTypes.filter((option) => option.value).map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Building"
                value={formValues.building}
                onChange={(e) => setFormValues({ ...formValues, building: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Floor"
                value={formValues.floor}
                onChange={(e) => setFormValues({ ...formValues, floor: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Capacity"
                type="number"
                value={formValues.capacity}
                onChange={(e) => setFormValues({ ...formValues, capacity: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Location"
                value={formValues.location}
                onChange={(e) => setFormValues({ ...formValues, location: e.target.value })}
                placeholder="Example: SR Block, Seventh Floor"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                minRows={3}
                value={formValues.description}
                onChange={(e) => setFormValues({ ...formValues, description: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Amenities"
                helperText="Separate items with commas"
                value={formValues.amenities}
                onChange={(e) => setFormValues({ ...formValues, amenities: e.target.value })}
                placeholder="Projector, Whiteboard, Wi-Fi"
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Availability"
                value={formValues.is_available}
                onChange={(e) => setFormValues({ ...formValues, is_available: e.target.value })}
              >
                <MenuItem value="true">Available</MenuItem>
                <MenuItem value="false">Unavailable</MenuItem>
              </TextField>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                select
                label="Requires Approval"
                value={formValues.requires_approval}
                onChange={(e) => setFormValues({ ...formValues, requires_approval: e.target.value })}
              >
                <MenuItem value="true">Yes</MenuItem>
                <MenuItem value="false">No</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCreateOpen(false)} disabled={saving}>
            Cancel
          </Button>
          <Button variant="contained" onClick={handleCreateResource} disabled={saving}>
            {saving ? 'Saving...' : 'Create Resource'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Resources;