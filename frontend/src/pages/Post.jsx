import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Box,
  Stack,
  Chip,
  Button as MuiButton,
  CircularProgress,
  Alert,
  Divider
} from "@mui/material";
import {
  ArrowBack as ArrowBackIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  CalendarMonth as CalendarMonthIcon
} from "@mui/icons-material";

function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleteError, setDeleteError] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch(`http://localhost:5000/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data.post);
      })
      .catch((err) => console.error("Error fetching post:", err))
      .finally(() => setLoading(false));
  }, [id]);

  const deletePost = async () => {
    setDeleteError("");
    setIsDeleting(true);

    try {
      const res = await fetch(`http://localhost:5000/posts/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" }
      });

      if (res.ok) {
        alert("Post deleted.");
        navigate("/");
      } else {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.message || "Error deleting post. Please try again.");
      }
    } catch (err) {
      console.log(err);
      setDeleteError("Network error while deleting post.");
    } finally {
      setIsDeleting(false);
    }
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

  if (!post) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Alert severity="error">Post not found.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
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
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Stack spacing={3}>
            <Box>
              <Typography variant="h4" component="h1" fontWeight={700} gutterBottom>
                {post.title}
              </Typography>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                <CalendarMonthIcon fontSize="small" color="action" />
                <Typography variant="body2" color="text.secondary">
                  Created on:{" "}
                  {new Date(post.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </Typography>
              </Stack>
            </Box>

            <Divider />

            <Typography variant="body1" sx={{ whiteSpace: "pre-wrap", lineHeight: 1.9 }}>
              {post.content}
            </Typography>

            <Box>
              <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
                Tags
              </Typography>
              <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                {post.tags?.map((tag, index) => (
                  <Chip
                    key={index}
                    label={`#${tag}`}
                    color="primary"
                    variant="outlined"
                    size="small"
                  />
                ))}
              </Stack>
            </Box>

            {deleteError && <Alert severity="error">{deleteError}</Alert>}

            <Divider />

            <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="space-between">
              <MuiButton
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate("/")}
                sx={{ borderRadius: 2, textTransform: "none" }}
              >
                Back to Home
              </MuiButton>

              <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                <Button label="Update Post" to={`/posts/${post._id}/edit`} variant="ghost" />
                <MuiButton
                  variant="contained"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={deletePost}
                  disabled={isDeleting}
                  sx={{
                    borderRadius: 2,
                    textTransform: "none",
                    px: 3,
                    fontWeight: 600
                  }}
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </MuiButton>
              </Stack>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}

export default Post;