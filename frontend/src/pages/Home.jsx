import React, { useEffect, useState } from "react";
import Post from "./Post.jsx";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button.jsx";
import {
    Container,
    Card,
    CardContent,
    Typography,
    Box,
    Chip,
    Stack,
    CircularProgress
} from "@mui/material";

function Home() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:5000/posts")
            .then((response) => response.json())
            .then((data) => {
                console.log(data.posts);
                setPosts(data.posts);
                setLoading(false);
            })
            .catch((err) => {
                setLoading(false);
                console.error("Error fetching posts:", err)});
    }, []);

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }}>
                <CircularProgress />
            </Box>
        );
    }
    return (
        <Container id="home" maxWidth="md" sx={{ py: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "flex-end", mb: 3 }}>
                <Button id="newPost" label="Create New Post" to="/create" />
            </Box>

            <Box id="container" sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                {posts.map((post) => (
                    <Card key={post._id} sx={{ borderRadius: 2, boxShadow: 3 }}>
                        <CardContent>
                            <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 600 }}>
                                {post.title}
                            </Typography>

                            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
                                {post.content.length > 300
                                    ? post.content.substring(0, 300) + "..."
                                    : post.content}
                            </Typography>

                            <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" sx={{ mb: 2 }}>
                                <button
                                    variant="outlined"
                                    size="small"
                                    onClick={() => navigate(`/posts/${post._id}`)}
                                    sx={{ borderRadius: 2 }}
                                >
                                    Read
                                </button>
                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                                    {post.tags.map((tag) => (
                                        <Chip key={tag} label={tag} size="small" color="primary" variant="outlined" />
                                    ))}
                                </Box>
                            </Stack>

                            <Typography variant="caption" color="text.secondary">
                                Created on: {new Date(post.createdAt).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric"
                                })}
                            </Typography>
                        </CardContent>
                    </Card>
                ))}
            </Box>
        </Container>
    );
}

export default Home;