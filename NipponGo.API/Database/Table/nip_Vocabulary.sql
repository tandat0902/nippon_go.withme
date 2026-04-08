IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_Vocabulary]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_Vocabulary]
GO

/*
=========================================================================================================
  Module      : Vocabulary SQL File (nip_Vocabulary.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_Vocabulary] (
	[vocab_id] [uniqueidentifier] NOT NULL DEFAULT (NEWID()),
	[lesson_id] [uniqueidentifier] NOT NULL,
	[kanji] [nvarchar] (50) DEFAULT (N''),
	[hiragana] [nvarchar] (100) NOT NULL,
	[meaning_vi] [nvarchar] (500) NOT NULL,
	[audio_path] [nvarchar] (255) DEFAULT (N''),
	[example_ja] [nvarchar] (max) DEFAULT (N''),
	[example_vi] [nvarchar] (max) DEFAULT (N'')
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Vocabulary] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_Vocabulary] PRIMARY KEY CLUSTERED ([vocab_id]) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Vocabulary] WITH CHECK ADD 
	CONSTRAINT [FK_nip_Vocabulary_nip_Lesson] FOREIGN KEY([lesson_id])
	REFERENCES [dbo].[nip_Lesson] ([lesson_id]) ON DELETE CASCADE
GO