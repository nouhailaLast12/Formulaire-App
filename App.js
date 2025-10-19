
import { useState, useEffect } from "react";
import styled, { createGlobalStyle, keyframes } from "styled-components";

// Styles globaux améliorés
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(-45deg, #ee7752, #e73c7e, #23a6d5, #23d5ab);
    background-size: 400% 400%;
    animation: gradient 15s ease infinite;
    min-height: 100vh;
    overflow-x: hidden;
    direction: rtl;
  }

  @keyframes gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
`;

// Animations avancées
const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(0deg); }
  33% { transform: translateY(-20px) rotate(120deg); }
  66% { transform: translateY(10px) rotate(240deg); }
`;

const glow = keyframes`
  0%, 100% { box-shadow: 0 0 20px rgba(66, 153, 225, 0.5); }
  50% { box-shadow: 0 0 40px rgba(66, 153, 225, 0.8), 0 0 60px rgba(66, 153, 225, 0.4); }
`;

const shake = keyframes`
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
`;

const slideInFromLeft = keyframes`
  from { 
    transform: translateX(-100px) rotate(-10deg);
    opacity: 0;
  }
  to { 
    transform: translateX(0) rotate(0deg);
    opacity: 1;
  }
`;

const typewriter = keyframes`
  from { width: 0; }
  to { width: 100%; }
`;

const bounceIn = keyframes`
  0% { 
    transform: scale(0.3) rotate(180deg);
    opacity: 0;
  }
  50% { 
    transform: scale(1.05) rotate(-5deg);
  }
  70% { 
    transform: scale(0.9) rotate(2deg);
  }
  100% { 
    transform: scale(1) rotate(0deg);
    opacity: 1;
  }
`;

const tableRowAppear = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

// Composants stylisés améliorés
const AppContainer = styled.div`
  min-height: 100vh;
  padding: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  overflow: hidden;
`;

const FloatingOrbs = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 0;
`;

const Orb = styled.div`
  position: absolute;
  width: ${props => props.size || '100px'};
  height: ${props => props.size || '100px'};
  background: ${props => props.color || 'rgba(255,255,255,0.1)'};
  border-radius: 50%;
  animation: ${float} ${props => props.duration || '20s'} linear infinite;
  top: ${props => props.top || '10%'};
  right: ${props => props.right || '10%'};
  filter: blur(${props => props.blur || '5px'});
`;

const Header = styled.header`
  text-align: center;
  margin-bottom: 50px;
  animation: ${slideInFromLeft} 1s ease-out;
  position: relative;
  z-index: 1;
`;

const AnimatedTitle = styled.h1`
  font-size: 3rem;
  color: white;
  margin-bottom: 15px;
  text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  font-weight: 800;
  background: linear-gradient(45deg, #fff, #f0f0f0, #fff);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: shine 3s linear infinite;
  
  @keyframes shine {
    to { background-position: 200% center; }
  }
`;

const TypewriterSubtitle = styled.p`
  font-size: 1.3rem;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 300;
  overflow: hidden;
  border-right: 2px solid white;
  white-space: nowrap;
  margin: 0 auto;
  animation: ${typewriter} 3s steps(40, end), blink-caret 0.75s step-end infinite;
  
  @keyframes blink-caret {
    from, to { border-color: transparent; }
    50% { border-color: white; }
  }
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  width: 100%;
  max-width: 1300px;
  position: relative;
  z-index: 1;

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const HolographicCard = styled.div`
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(25px);
  border-radius: 25px;
  padding: 35px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  position: relative;
  overflow: hidden;
  animation: ${slideInFromLeft} 0.8s ease-out ${props => props.delay || '0s'} both;
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
    transition: right 0.6s;
  }

  &:hover {
    transform: translateY(-10px) scale(1.02);
    animation: ${glow} 2s ease-in-out infinite;
    
    &::before {
      right: 100%;
    }
  }
`;

const FormTitle = styled.h2`
  font-size: 2rem;
  color: white;
  margin-bottom: 30px;
  text-align: center;
  font-weight: 700;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
  position: relative;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    right: 50%;
    transform: translateX(50%);
    width: 50px;
    height: 3px;
    background: linear-gradient(90deg, #4299e1, #e73c7e);
    border-radius: 2px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  position: relative;
`;

const Label = styled.label`
  font-size: 1rem;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 10px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Input = styled.input`
  padding: 18px 20px;
  border: 2px solid ${props => props.error ? '#ff4757' : 'rgba(255, 255, 255, 0.3)'};
  border-radius: 15px;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  backdrop-filter: blur(10px);
  text-align: right;

  &::placeholder {
    color: rgba(255, 255, 255, 0.6);
    text-align: right;
  }

  &:focus {
    outline: none;
    border-color: ${props => props.error ? '#ff4757' : '#4299e1'};
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 0 0 4px ${props => props.error ? 'rgba(255, 71, 87, 0.2)' : 'rgba(66, 153, 225, 0.2)'};
    transform: translateY(-3px);
  }
`;

const Select = styled.select`
  padding: 18px 20px;
  border: 2px solid ${props => props.error ? '#ff4757' : 'rgba(255, 255, 255, 0.3)'};
  border-radius: 15px;
  font-size: 1.1rem;
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  backdrop-filter: blur(10px);
  text-align: right;
  cursor: pointer;

  option {
    background: #2d3748;
    color: white;
    text-align: right;
  }

  &:focus {
    outline: none;
    border-color: ${props => props.error ? '#ff4757' : '#4299e1'};
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 0 0 4px ${props => props.error ? 'rgba(255, 71, 87, 0.2)' : 'rgba(66, 153, 225, 0.2)'};
    transform: translateY(-3px);
  }
`;

const ErrorMessage = styled.p`
  color: #ff4757;
  font-size: 0.9rem;
  margin-top: 8px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 5px;
  animation: ${shake} 0.5s ease;
  text-align: right;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 20px;
`;

const PrimaryButton = styled.button`
  flex: 1;
  background: linear-gradient(135deg, #4299e1 0%, #e73c7e 100%);
  color: white;
  border: none;
  padding: 18px 30px;
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    right: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
    transition: right 0.5s;
  }

  &:hover {
    background: linear-gradient(135deg, #e73c7e 0%, #4299e1 100%);
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);

    &::before {
      right: 100%;
    }
  }

  &:active {
    transform: translateY(-1px) scale(1.02);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none;
  }
`;

const SecondaryButton = styled.button`
  padding: 18px 30px;
  border: 2px solid rgba(255, 255, 255, 0.5);
  background: transparent;
  color: white;
  border-radius: 15px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.8);
    transform: translateY(-3px);
  }
`;

const TableContainer = styled.div`
  margin-top: 40px;
  width: 100%;
  max-width: 1300px;
  position: relative;
  z-index: 1;
`;

const DataTable = styled.table`
  width: 100%;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(25px);
  border-radius: 25px;
  border-collapse: collapse;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.3);
  animation: ${slideInFromLeft} 0.8s ease-out;
`;

const TableHeader = styled.thead`
  background: linear-gradient(135deg, #4299e1 0%, #e73c7e 100%);
`;

const TableHeaderCell = styled.th`
  padding: 20px;
  color: white;
  font-weight: 600;
  font-size: 1.1rem;
  text-align: right;
  border-bottom: 2px solid rgba(255, 255, 255, 0.3);
`;

const TableRow = styled.tr`
  animation: ${tableRowAppear} 0.5s ease-out;
  transition: all 0.3s ease;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: scale(1.01);
  }

  &:last-child {
    border-bottom: none;
  }
`;

const TableCell = styled.td`
  padding: 18px 20px;
  color: white;
  text-align: right;
  font-weight: 400;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`;

const EmptyMessage = styled.div`
  text-align: center;
  color: rgba(255, 255, 255, 0.7);
  padding: 40px;
  font-size: 1.1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 15px;
  margin-top: 20px;
`;

const DeleteButton = styled.button`
  background: linear-gradient(135deg, #ff4757 0%, #ff3742 100%);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
    box-shadow: 0 4px 15px rgba(255, 71, 87, 0.4);
  }
`;

// Composant principal avec éléments flottants
const FloatingBackground = () => (
  <FloatingOrbs>
    <Orb size="120px" color="rgba(255,255,255,0.05)" top="5%" right="5%" duration="25s" />
    <Orb size="80px" color="rgba(66,153,225,0.08)" top="15%" right="80%" duration="30s" />
    <Orb size="150px" color="rgba(231,60,126,0.06)" top="60%" right="10%" duration="35s" />
    <Orb size="100px" color="rgba(35,166,213,0.07)" top="70%" right="85%" duration="28s" />
  </FloatingOrbs>
);
// Composant principal
export default function DynamicFormApp() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    job: ''
  });
  const [errors, setErrors] = useState({});
  const [users, setUsers] = useState([]);

  const jobs = [
    "Développeur Web",
    "Designer Graphique",
    "Ingénieur Logiciel",
    "Chef de Projet",
    "Analyste de Données",
    "Marketeur Digital",
    "Médecin",
    "Ingénieur",
    "Enseignant",
    "Employé Administratif"
  ];

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Le nom est requis";
    if (!formData.email.trim()) newErrors.email = "L'email est requis";
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email invalide";
    if (!formData.job) newErrors.job = "Le métier est requis";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const newUser = {
        id: Date.now(),
        name: formData.name,
        email: formData.email,
        job: formData.job,
        date: new Date().toLocaleDateString('fr-FR')
      };
      setUsers([newUser, ...users]);
      setFormData({ name: '', email: '', job: '' });
      setErrors({});
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', job: '' });
    setErrors({});
  };

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <>
      <GlobalStyle />
      <AppContainer>
        <FloatingBackground />
        <Header>
          <AnimatedTitle>Formulaire d’ajout d’utilisateurs</AnimatedTitle>
          <TypewriterSubtitle>
            Ajoutez et affichez les informations des utilisateurs de façon dynamique
          </TypewriterSubtitle>
        </Header>

        <GridContainer>
          <HolographicCard delay="0.2s">
            <FormTitle>Formulaire d’ajout</FormTitle>
            <Form onSubmit={handleSubmit}>
              <FormGroup>
                <Label>👤 Nom complet</Label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  error={errors.name}
                  placeholder="Entrez votre nom complet"
                />
                {errors.name && <ErrorMessage>⚠ {errors.name}</ErrorMessage>}
              </FormGroup>

              <FormGroup>
                <Label>📧 Adresse e-mail</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  error={errors.email}
                  placeholder="exemple@email.com"
                />
                {errors.email && <ErrorMessage>⚠ {errors.email}</ErrorMessage>}
              </FormGroup>

              <FormGroup>
                <Label>💼 Métier</Label>
                <Select
                  value={formData.job}
                  onChange={(e) => setFormData({...formData, job: e.target.value})}
                  error={errors.job}
                >
                  <option value="">Choisissez un métier</option>
                  {jobs.map((job, index) => (
                    <option key={index} value={job}>{job}</option>
                  ))}
                </Select>
                {errors.job && <ErrorMessage>⚠ {errors.job}</ErrorMessage>}
              </FormGroup>

              <ButtonGroup>
                <PrimaryButton type="submit">
                  ➕ Ajouter
                </PrimaryButton>
                <SecondaryButton type="button" onClick={handleReset}>
                  🗑️ Effacer
                </SecondaryButton>
              </ButtonGroup>
            </Form>
          </HolographicCard>

          <HolographicCard delay="0.4s">
            <FormTitle>Informations sur l’application</FormTitle>
            <div style={{color: 'white', lineHeight: '1.8', textAlign: 'left'}}>
              <p>✨ Formulaire interactif en français</p>
              <p>🎨 Affichage dynamique des données</p>
              <p>⚡ Ajout et suppression des utilisateurs facilement</p>
              <p>🔮 Interface moderne et attrayante</p>
              <p>💫 Validation automatique des champs</p>
              <p style={{marginTop: '20px', fontSize: '0.9rem', opacity: '0.8'}}>
                Nombre total d’utilisateurs ajoutés : <strong>{users.length}</strong>
              </p>
            </div>
          </HolographicCard>
        </GridContainer>

        <TableContainer>
          <FormTitle>Liste des utilisateurs</FormTitle>
          {users.length > 0 ? (
            <DataTable>
              <TableHeader>
                <tr>
                  <TableHeaderCell>Actions</TableHeaderCell>
                  <TableHeaderCell>Date d’ajout</TableHeaderCell>
                  <TableHeaderCell>Métier</TableHeaderCell>
                  <TableHeaderCell>Email</TableHeaderCell>
                  <TableHeaderCell>Nom</TableHeaderCell>
                </tr>
              </TableHeader>
              <tbody>
                {users.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <DeleteButton onClick={() => handleDelete(user.id)}>
                        🗑️ Supprimer
                      </DeleteButton>
                    </TableCell>
                    <TableCell>{user.date}</TableCell>
                    <TableCell>{user.job}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.name}</TableCell>
                  </TableRow>
                ))}
              </tbody>
            </DataTable>
          ) : (
            <EmptyMessage>
              📝 Aucune donnée pour le moment. Commencez par ajouter un utilisateur !
            </EmptyMessage>
          )}
        </TableContainer>
      </AppContainer>
    </>
  );
}
