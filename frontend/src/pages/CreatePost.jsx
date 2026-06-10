import React, { useState } from 'react';
import Button from '../components/Button.jsx';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Card,
  CardContent,
  CardHeader,
  TextField,
  Button as MuiButton,
  Typography,
  Box,
  Alert,
  Stack,
  IconButton,
  GlobalStyles
} from "@mui/material";
import { ArrowBack as ArrowBackIcon, Title as TitleIcon, Notes as NotesIcon, Tag as TagIcon } from "@mui/icons-material";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const res = await fetch('http://localhost:5000/posts', {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          content,
          tags: tags.split(",").map((tag) => tag.trim()).filter(tag => tag)
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Post created successfully!");
        setMessageType("success");
        setTitle("");
        setContent("");
        setTags("");

        setTimeout(() => {
          navigate("/");
        }, 1400);
      } else {
        setMessage("❌ Failed to create post: " + (data.message || "Unknown error"));
        setMessageType("error");
      }
    } catch (err) {
      console.error(err);
      setMessage("❌ Network error. Please check your connection.");
      setMessageType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Shared sx for outlined TextField that adapts to light/dark mode and handles autofill
  const outlinedFieldSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      bgcolor: (theme) =>
        theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#ffffff',
      // remove default outline color so the fill looks soft; we'll highlight on hover/focus
      '& fieldset': {
        borderColor: 'transparent',
      },
      '&:hover fieldset': {
        borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.06)' : theme.palette.primary.light,
      },
      '&.Mui-focused fieldset': {
        borderColor: (theme) => theme.palette.primary.main,
        borderWidth: 2,
      },
      // input text color
      '& .MuiOutlinedInput-input': {
        color: 'text.primary',
      },
    },
    '& .MuiFormHelperText-root': {
      color: 'text.secondary',
    },
    // Chrome autofill override
    '& input:-webkit-autofill, & textarea:-webkit-autofill': {
      WebkitBoxShadow: (theme) => `0 0 0 1000px ${theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#ffffff'} inset !important`,
      WebkitTextFillColor: (theme) => `${theme.palette.text.primary} !important`,
      // disable background-clip issues
      backgroundClip: 'padding-box',
    },
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      {/* Global small fix to help form controls respect color-scheme in some browsers */}
      <GlobalStyles styles={{ 'html, body': { colorScheme: 'light dark' } }} />

      <Card sx={{
        borderRadius: 3,
        boxShadow: 6,
        background: (theme) => theme.palette.mode === 'dark'
          ? 'linear-gradient(135deg, rgba(30,30,30,1) 0%, rgba(45,45,45,1) 100%)'
          : 'linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)',
        p: 0
      }}>
        <CardHeader
          avatar={
            <Box sx={{
              bgcolor: 'primary.main',
              borderRadius: '50%',
              p: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <TitleIcon sx={{ color: 'white', fontSize: 28 }} />
            </Box>
          }
          title={
            <Typography variant="h4" component="h1" fontWeight={700}>
              Create New Post
            </Typography>
          }
          subheader={
            <Typography variant="body2" color="text.secondary">
              Share your thoughts with the world
            </Typography>
          }
          sx={{ pb: 1, px: 3, pt: 3 }}
        />

        <CardContent sx={{ px: 3, pb: 4 }}>
          <form onSubmit={handleSubmit}>
            <Stack spacing={3}>
              <TextField
                fullWidth
                label="Post Title *"
                placeholder="Enter an engaging title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                variant="outlined"
                size="medium"
                InputProps={{
                  startAdornment: <TitleIcon sx={{ mr: 1, color: 'text.secondary' }} />
                }}
                sx={outlinedFieldSx}
                helperText={title.length > 0 ? `${title.length}/100 characters` : ''}
                inputProps={{ maxLength: 100 }}
              />

              <TextField
                fullWidth
                label="Post Content *"
                placeholder="Write your amazing content here..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                variant="outlined"
                multiline
                rows={8}
                InputProps={{
                  startAdornment: <NotesIcon sx={{ mr: 1, mt: 0.5, color: 'text.secondary' }} />
                }}
                sx={outlinedFieldSx}
                helperText={content.length > 0 ? `${content.length}/2000 characters` : ''}
                inputProps={{ maxLength: 2000 }}
              />

              <TextField
                fullWidth
                label="Tags"
                placeholder="react, javascript, tutorial (comma separated)"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                variant="outlined"
                InputProps={{
                  startAdornment: <TagIcon sx={{ mr: 1, color: 'text.secondary' }} />
                }}
                sx={outlinedFieldSx}
                helperText="Separate tags with commas (e.g., react, javascript, tutorial)"
              />

              {message && (
                <Alert
                  severity={messageType === "success" ? "success" : "error"}
                  sx={{
                    borderRadius: 2,
                    fontWeight: 500,
                    animation: 'fadeIn 0.25s ease-in'
                  }}
                >
                  {message}
                </Alert>
              )}

              <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 1 }}>
                <Button
                  label="Back to home"
                  to="/"
                  variant="ghost"
                  size="medium"
                />
                <MuiButton
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={isSubmitting || !title || !content}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: '1.05rem',
                    fontWeight: 600,
                    borderRadius: 2,
                    background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    '&:hover': {
                      background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                    },
                    '&.Mui-disabled': {
                      background: (theme) => theme.palette.action.disabledBackground,
                      color: (theme) => theme.palette.action.disabled
                    },
                  }}
                >
                  {isSubmitting ? "Creating..." : "Create Post"}
                </MuiButton>
              </Stack>
            </Stack>
          </form>
        </CardContent>
      </Card>

      <IconButton
        onClick={() => navigate("/")}
        sx={{
          position: "fixed",
          bottom: 24,
          left: 24,
          bgcolor: 'background.paper',
          boxShadow: 4,
          '&:hover': {
            bgcolor: 'action.hover',
            transform: 'scale(1.04)'
          },
          transition: 'all 0.2s ease'
        }}
        aria-label="back"
      >
        <ArrowBackIcon />
      </IconButton>
    </Container>
  );
}

export default CreatePost;