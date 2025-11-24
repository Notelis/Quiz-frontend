"use client";
import { Container, Card, Button, ListGroup } from 'react-bootstrap';

export default function Home() {
  const nama = "Rafael Theng";
  const nim = "535240153";
  const topik = "Website Galeri Wisata";

  return (
    <Container className="d-flex flex-column align-items-center justify-content-center min-vh-100 py-5 bg-light">
      
        <Card.Body>
          <hr className="mb-4" />
          <h2 className="mt-4 mb-3 text-secondary border-bottom pb-2">Data Diri</h2>

          <ListGroup variant="flush">
            <ListGroup.Item className="d-flex justify-content-between align-items-center">
              <strong>Nama:</strong> <span className="text-dark">{nama}</span>
            </ListGroup.Item>
            <ListGroup.Item className="d-flex justify-content-between align-items-center">
              <strong>NIM:</strong> <span className="text-dark">{nim}</span>
            </ListGroup.Item>
          </ListGroup>

          <h2 className="mt-5 mb-3 text-secondary border-bottom pb-2">Topik: Website Galeri Wisata</h2>

        </Card.Body>

        <div className="text-center mt-5">
          <Button 
            variant="primary" 
            href="/tour" 
            className="px-5 py-2 shadow-sm fw-bold rounded-pill"
          >
            Mulai Eksplorasi Galeri Wisata
          </Button>
        </div>
      
    </Container>
  );
}