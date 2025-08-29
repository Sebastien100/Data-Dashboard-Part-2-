import React, { useState } from 'react';
import { Dropdown, Card, ListGroup } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const authors = [
  {
    name: 'Albert Einstein',
    birthDate: 'March 14, 1879',
    accomplishments: ['Theory of Relativity'],
    deathDate: 'April 18, 1955',
  },
  {
    name: 'Thomas Edison',
    birthDate: 'February 11, 1847',
    accomplishments: ['Electric light bulb', 'Phonograph'],
    deathDate: 'October 18, 1931',
  },
  {
    name: 'Charles Dickens',
    birthDate: 'February 7, 1812',
    accomplishments: ['Great Expectations', 'A Tale of Two Cities'],
    deathDate: 'June 9, 1870',
  },
  {
    name: 'Mark Twain',
    birthDate: 'November 30, 1835',
    accomplishments: ['The Adventures of Tom Sawyer', 'Adventures of Huckleberry Finn'],
    deathDate: 'April 21, 1910',
  },
  {
    name: 'Oscar Wilde',
    birthDate: 'October 16, 1854',
    accomplishments: ['The Picture of Dorian Gray', 'The Importance of Being Earnest'],
    deathDate: 'November 30, 1900',
  },
];

function App() {
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  const handleAuthorSelect = (author) => {
    setSelectedAuthor(author);
  };

  const renderAuthorDropdown = () => {
    return (
      <Dropdown>
        <Dropdown.Toggle variant="primary" id="dropdown-basic">
          {selectedAuthor ? selectedAuthor.name : 'Select an author'}
        </Dropdown.Toggle>
        <Dropdown.Menu>
          {authors.map((author) => (
            <Dropdown.Item key={author.name} onClick={() => handleAuthorSelect(author)}>
              {author.name}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    );
  };

  const renderAuthorProfile = () => {
    if (!selectedAuthor) return null;

    return (
      <div className="chart-container">
        <h2>{selectedAuthor.name}'s Chart</h2>
        <Card>
          <Card.Body>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <strong>Date of Birth:</strong> {selectedAuthor.birthDate}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Accomplishments:</strong>
                <ul>
                  {selectedAuthor.accomplishments.map((achievement, index) => (
                    <li key={index}>{achievement}</li>
                  ))}
                </ul>
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Date of Death:</strong> {selectedAuthor.deathDate}
              </ListGroup.Item>
              {/* Add more details here based on the author's life */}
            </ListGroup>
          </Card.Body>
        </Card>
      </div>
    );
  };

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">H i s t o r i c a l - F i g u r e s</h1>
      <div className="row justify-content-center mb-3">
        <div className="col-md-6 text-center">{renderAuthorDropdown()}</div>
      </div>
      <div className="row justify-content-center">
        <div className="col-md-8">{renderAuthorProfile()}</div>
      </div>
    </div>
  );
}

export default App;
