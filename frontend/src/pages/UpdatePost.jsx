import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../components/Button";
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
  CircularProgress,
  GlobalStyles
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Save as SaveIcon,
  Tag as TagIcon,
  Notes as NotesIcon,
  Title as TitleIcon
} from "@mui/icons-material";

function UpdatePost() {
  const { id } = useParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        const post = data.post;
        setTitle(post.title || "");
        setContent(post.content || "");
        setTags((post.tags || []).join(", "));
      })
      .catch((err) => console.error("Error fetching post:", err))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const res = await fetch(`http://localhost:5000/posts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          content,
          tags: tags
            .split(",")
            .map((tag) => tag.trim())
            .filter((tag) => tag)
        })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Post updated successfully.");
        setMessageType("success");
        setTimeout(() => {
          navigate(`/posts/${id}`);
        }, 1000);
      } else {
        setMessage("❌ Failed to update post: " + (data.message || "Unknown error"));
        setMessageType("error");
      }
    } catch (err) {
      console.log(err);
      setMessage("❌ Network error. Please try again.");
      setMessageType("error");
    } finally {
      setSaving(false);
    }
  };

  const outlinedFieldSx = {
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      bgcolor: (theme) =>
        theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#ffffff',
      '& fieldset': {
        borderColor: 'transparent',
      },
      '&:hover fieldset': {
        borderColor: (theme) =>
          theme.palette.mode === 'dark'
            ? 'rgba(255,255,255,0.08)'
            : theme.palette.primary.light,
      },
      '&.Mui-focused fieldset': {
        borderColor: (theme) => theme.palette.primary.main,
        borderWidth: 2,
      },
      '& .MuiOutlinedInput-input': {
        color: 'text.primary',
      },
    },
    '& .MuiFormHelperText-root': {
      color: 'text.secondary',
    },
    '& input:-webkit-autofill, & textarea:-webkit-autofill': {
      WebkitBoxShadow: (theme) =>
        `0 0 0 1000px ${
          theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.03)' : '#ffffff'
        } inset !important`,
      WebkitTextFillColor: (theme) => `${theme.palette.text.primary} !important`,
      backgroundClip: 'padding-box',
    },
  };

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "40vh" }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <GlobalStyles styles={{ 'html, body': { colorScheme: 'light dark' } }} />

      <Card
        sx={{
          borderRadius: 3,
          boxShadow: 6,
          background: (theme) =>
            theme.palette.mode === "dark"
              ? "linear-gradient(135deg, rgba(30,30,30,1) 0%, rgba(45,45,45,1) 100%)"
              : "linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%)",
        }}
      >
        <CardHeader
          avatar={
            <Box
              sx={{
                bgcolor: "primary.main",
                borderRadius: "50%",
                p: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <EditIcon sx={{ color: "white", fontSize: 28 }} />
            </Box>
          }
          title={
            <Typography variant="h4" component="h1" fontWeight={700}>
              Edit Post
            </Typography>
          }
          subheader={
            <Typography variant="body2" color="text.secondary">
              Update your post details and save changes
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
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                variant="outlined"
                InputProps={{
                  startAdornment: <TitleIcon sx={{ mr: 1, color: "text.secondary" }} />
                }}
                sx={outlinedFieldSx}
                helperText={title.length > 0 ? `${title.length}/100 characters` : ""}
                inputProps={{ maxLength: 100 }}
              />

              <TextField
                fullWidth
                label="Post Content *"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
                variant="outlined"
                multiline
                rows={8}
                InputProps={{
                  startAdornment: <NotesIcon sx={{ mr: 1, mt: 0.5, color: "text.secondary" }} />
                }}
                sx={outlinedFieldSx}
                helperText={content.length > 0 ? `${content.length}/2000 characters` : ""}
                inputProps={{ maxLength: 2000 }}
              />

              <TextField
                fullWidth
                label="Tags"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                variant="outlined"
                InputProps={{
                  startAdornment: <TagIcon sx={{ mr: 1, color: "text.secondary" }} />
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
                  }}
                >
                  {message}
                </Alert>
              )}

              <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ pt: 1 }}>
                <Button label="Back to Home" to="/" variant="ghost" size="medium" />
                <MuiButton
                  type="submit"
                  variant="contained"
                  size="large"
                  disabled={saving || !title || !content}
                  startIcon={<SaveIcon />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    borderRadius: 2,
                    background: (theme) =>
                      `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    "&:hover": {
                      background: (theme) =>
                        `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                    },
                    "&.Mui-disabled": {
                      background: (theme) => theme.palette.action.disabledBackground,
                      color: (theme) => theme.palette.action.disabled,
                    },
                  }}
                >
                  {saving ? "Saving..." : "Confirm Changes"}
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
          bgcolor: "background.paper",
          boxShadow: 4,
          "&:hover": {
            bgcolor: "action.hover",
            transform: "scale(1.04)",
          },
          transition: "all 0.2s ease",
        }}
        aria-label="back"
      >
        <ArrowBackIcon />
      </IconButton>
    </Container>
  );
}

export default UpdatePost;