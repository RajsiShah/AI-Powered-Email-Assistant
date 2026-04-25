import { useState } from 'react'
import Container from '@mui/material/Container'
import {
  Typography,
  Box,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button
} from '@mui/material'
import axios from 'axios'
import './App.css'

function App() {
  const [emailContent, setEmailContent] = useState('')
  const [tone, setTone] = useState('')
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState('')

  // API Call
 const handleSubmit = async () => {
  try {
    setLoading(true)

    const res = await axios.post(
      'http://localhost:8080/api/email/generate',
      {
        emailContent,
        tone
      }
    )

    const formattedResponse =
      typeof res.data === 'string'
        ? res.data
        : JSON.stringify(res.data, null, 2)

    setResponse(formattedResponse)
  } catch (error) {
    console.error(error)
    setResponse('Error generating reply')
  } finally {
    setLoading(false)
  }
}

  // Copy Function
  const handleCopy = () => {
    navigator.clipboard.writeText(response)
  }

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      
      {/* Heading */}
      <Typography variant="h3" component="h1" gutterBottom>
        Email Reply Generator
      </Typography>

      {/* Email Input */}
      <Box sx={{ mt: 3 }}>
        <TextField
          fullWidth
          multiline
          rows={6}
          variant="outlined"
          label="Original Email Content"
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
        />
      </Box>

      {/* Tone Dropdown */}
      <Box sx={{ mt: 3 }}>
        <FormControl fullWidth>
          <InputLabel>Tone (optional)</InputLabel>
          <Select
            value={tone}
            label="Tone (optional)"
            onChange={(e) => setTone(e.target.value)}
          >
            <MenuItem value="">None</MenuItem>
            <MenuItem value="professional">Professional</MenuItem>
            <MenuItem value="casual">Casual</MenuItem>
            <MenuItem value="friendly">Friendly</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Generate Button (LEFT) */}
      <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-start' }}>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={!emailContent || loading}
          sx={{ borderRadius: 2, textTransform: 'none' }}
        >
          {loading ? 'Generating...' : 'Generate Reply'}
        </Button>
      </Box>

      {/* Response Section */}
      {response && (
        <Box sx={{ mt: 4 }}>
          
          <Typography variant="h5" gutterBottom>
            Generated Reply:
          </Typography>

          <TextField
            fullWidth
            multiline
            rows={6}
            value={response}
            InputProps={{ readOnly: true }}
            sx={{ backgroundColor: '#f5f5f5' }}
          />

          {/* Copy Button LEFT */}
          <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-start' }}>
            <Button
              variant="outlined"
              onClick={handleCopy}
              sx={{ textTransform: 'none' }}
            >
              Copy to Clipboard
            </Button>
          </Box>

        </Box>
      )}

    </Container>
  )
}

export default App