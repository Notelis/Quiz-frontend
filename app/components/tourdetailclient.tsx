"use client";

import { Container, Card, Button } from "react-bootstrap";

interface Wisata {
  imageUrl: string;
  title: string;
  location: string;
  description: string;
}

export default function TourDetailClient({ wisata }: { wisata: Wisata }) {
  return (
    <Container className="py-5">
      <Card className="p-4 shadow-sm">
        <Card.Img
          variant="top"
          src={wisata.imageUrl}
          style={{ height: "300px", objectFit: "cover" }}
        />

        <Card.Body>
          <h2>{wisata.title}</h2>
          <p className="text-muted">{wisata.location}</p>
          <p>{wisata.description}</p>

          <Button href="/tour" variant="secondary">
            ← Kembali
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}
