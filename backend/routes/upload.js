const express = require('express');
const { supabaseAdmin } = require('../config/supabase');
const router = express.Router();

// Middleware to verify authentication
const verifyAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const { data: { user }, error } = await supabaseAdmin.auth.getUser(token);
    
    if (error || !user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Authentication failed' });
  }
};

// Upload file to Supabase Storage
router.post('/', verifyAuth, async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const { userId, fileType } = req.body; // fileType: 'resume', 'document', etc.
    
    if (!userId || !fileType) {
      return res.status(400).json({ error: 'userId and fileType are required' });
    }

    // Generate unique filename
    const fileExtension = req.file.originalname.split('.').pop();
    const fileName = `${fileType}_${userId}_${Date.now()}.${fileExtension}`;
    const filePath = `uploads/${fileType}s/${fileName}`;

    // Upload to Supabase Storage
    const { data, error } = await supabaseAdmin.storage
      .from('documents')
      .upload(filePath, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false
      });

    if (error) {
      console.error('Upload error:', error);
      return res.status(500).json({ error: 'Failed to upload file' });
    }

    // Get public URL
    const { data: urlData } = supabaseAdmin.storage
      .from('documents')
      .getPublicUrl(filePath);

    // Update user record with file URL
    if (fileType === 'resume') {
      const { error: updateError } = await supabaseAdmin
        .from('students')
        .update({ 
          resume_url: urlData.publicUrl,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId);

      if (updateError) {
        console.error('Database update error:', updateError);
        return res.status(500).json({ error: 'File uploaded but failed to update profile' });
      }
    }

    res.json({
      message: 'File uploaded successfully',
      fileUrl: urlData.publicUrl,
      fileName: fileName,
      filePath: filePath
    });

  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get file from Supabase Storage
router.get('/:filePath', verifyAuth, async (req, res) => {
  try {
    const { filePath } = req.params;
    
    const { data, error } = await supabaseAdmin.storage
      .from('documents')
      .download(filePath);

    if (error) {
      return res.status(404).json({ error: 'File not found' });
    }

    // Convert blob to buffer and send
    const arrayBuffer = await data.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    res.set({
      'Content-Type': 'application/octet-stream',
      'Content-Disposition': `attachment; filename="${filePath.split('/').pop()}"`
    });
    
    res.send(buffer);

  } catch (error) {
    console.error('File fetch error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete file from Supabase Storage
router.delete('/:filePath', verifyAuth, async (req, res) => {
  try {
    const { filePath } = req.params;
    
    const { error } = await supabaseAdmin.storage
      .from('documents')
      .remove([filePath]);

    if (error) {
      return res.status(500).json({ error: 'Failed to delete file' });
    }

    res.json({ message: 'File deleted successfully' });

  } catch (error) {
    console.error('File delete error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// List user's uploaded files
router.get('/user/:userId', verifyAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    
    const { data, error } = await supabaseAdmin.storage
      .from('documents')
      .list(`uploads/`, {
        limit: 100,
        offset: 0
      });

    if (error) {
      return res.status(500).json({ error: 'Failed to list files' });
    }

    // Filter files for the specific user
    const userFiles = data.filter(file => 
      file.name.includes(`_${userId}_`)
    ).map(file => ({
      name: file.name,
      path: `uploads/${file.name}`,
      size: file.metadata?.size || 0,
      created_at: file.created_at
    }));

    res.json(userFiles);

  } catch (error) {
    console.error('File list error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;
