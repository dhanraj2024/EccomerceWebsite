import React, { useState } from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import './Contact.css';
import { send } from '@emailjs/browser';

function Contact() {
  const [from_name, setName] = useState('');
  const [from_email, setEmail] = useState('');
  const [from_message, setMessage] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const formData = {
      name: from_name,
      email: from_email,
      message: from_message,
    };
    console.log('Form submitted:', formData);

    // Optional: reset the fields after submit
    setName('');
    setEmail('');
    setMessage('');

    var templateParams = {
  to_name: 'Mahesh',
  from_name:from_name,
  from_email:from_email,
  // message:message
};

send('service_5xlls35', 'template_wpf5izq', templateParams,'z98fu_c36AzS2lF0A').then(
  (response) => {
    console.log('SUCCESS!', response.status, response.text);
  },
  (error) => {
    console.log('FAILED...', error);
  },
);
  }

  return (
    <div className="contact-page py-5">
      <Container>
        <Row className="mb-4 text-center">
          <Col>
            <h2>Contact Us</h2>
            <p>We'd love to hear from you! Fill out the form below.</p>
          </Col>
        </Row>
        <Row className="justify-content-center">
          <Col md={8}>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter your name"
                  value={from_name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                  type="email"
                  placeholder="Enter your email"
                  value={from_email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formMessage">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  placeholder="Your message..."
                  value={from_message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </Form.Group>

              <Button variant="primary" type="submit">
                Send Message
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;