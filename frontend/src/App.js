import React, { useState, useRef } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  CircularProgress,
  Alert,
  IconButton,

} from '@mui/material';
import {
  Send as SendIcon,
  Image as ImageIcon,
  Clear as ClearIcon
} from '@mui/icons-material';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageSelect = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        setError('Image size must be less than 10MB');
        return;
      }
      
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const clearImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!message.trim() && !selectedImage) {
      setError('Please enter a message or select an image');
      return;
    }

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('message', message);
    if (selectedImage) {
      formData.append('image', selectedImage);
    }

    try {
      const response = await axios.post('/chat/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const newMessage = {
        id: Date.now(),
        type: 'user',
        content: message,
        image: imagePreview,
        timestamp: new Date().toLocaleTimeString(),
      };

      const botResponse = {
        id: Date.now() + 1,
        type: 'bot',
        content: response.data.response,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages(prev => [...prev, newMessage, botResponse]);
      setMessage('');
      clearImage();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        Multi-Modal Chatbot
      </Typography>
      
      <Paper elevation={3} sx={{ p: 2, mb: 2, height: '60vh', overflowY: 'auto' }}>
        {messages.length === 0 ? (
          <Box display="flex" justifyContent="center" alignItems="center" height="100%">
            <Typography color="text.secondary">
              Start a conversation! You can send text messages and images.
            </Typography>
          </Box>
        ) : (
          messages.map((msg) => (
            <Box
              key={msg.id}
              sx={{
                mb: 2,
                display: 'flex',
                justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start',
              }}
            >
              <Paper
                elevation={1}
                sx={{
                  p: 2,
                  maxWidth: '70%',
                  bgcolor: msg.type === 'user' ? 'primary.main' : 'grey.100',
                  color: msg.type === 'user' ? 'white' : 'text.primary',
                }}
              >
                {msg.image && (
                  <Box mb={1}>
                    <img
                      src={msg.image}
                      alt="Uploaded"
                      style={{
                        maxWidth: '100%',
                        maxHeight: '200px',
                        borderRadius: '4px',
                      }}
                    />
                  </Box>
                )}
                <Typography variant="body1">{msg.content}</Typography>
                <Typography variant="caption" display="block" sx={{ mt: 1, opacity: 0.7 }}>
                  {msg.timestamp}
                </Typography>
              </Paper>
            </Box>
          ))
        )}
      </Paper>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Paper elevation={3} sx={{ p: 2 }}>
        <form onSubmit={handleSubmit}>
          {imagePreview && (
            <Box mb={2} position="relative">
              <img
                src={imagePreview}
                alt="Preview"
                style={{
                  maxWidth: '200px',
                  maxHeight: '150px',
                  borderRadius: '4px',
                }}
              />
              <IconButton
                size="small"
                onClick={clearImage}
                sx={{
                  position: 'absolute',
                  top: -8,
                  right: -8,
                  bgcolor: 'background.paper',
                }}
              >
                <ClearIcon />
              </IconButton>
            </Box>
          )}

          <Box display="flex" gap={1} alignItems="flex-start">
            <TextField
              fullWidth
              multiline
              maxRows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your message..."
              disabled={loading}
            />
            
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleImageSelect}
              style={{ display: 'none' }}
            />
            
            <IconButton
              color="primary"
              onClick={() => fileInputRef.current?.click()}
              disabled={loading}
            >
              <ImageIcon />
            </IconButton>
            
            <Button
              type="submit"
              variant="contained"
              disabled={loading || (!message.trim() && !selectedImage)}
              sx={{ minWidth: 'auto' }}
            >
              {loading ? <CircularProgress size={24} /> : <SendIcon />}
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}

export default App;