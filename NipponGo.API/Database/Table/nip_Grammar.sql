IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_Grammar]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_Grammar]
GO

/*
=========================================================================================================
  Module      : Grammar SQL File (nip_Grammar.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_Grammar] (
	[grammar_id] [uniqueidentifier] NOT NULL DEFAULT (NEWID()),
	[lesson_id] [uniqueidentifier] NOT NULL,
	[title] [nvarchar] (200) NOT NULL,
	[structure] [nvarchar] (max) NOT NULL,
	[explanation] [nvarchar] (max) NOT NULL,
	[note] [nvarchar] (max) DEFAULT (N'')
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Grammar] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_Grammar] PRIMARY KEY CLUSTERED ([grammar_id]) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Grammar] WITH CHECK ADD 
	CONSTRAINT [FK_nip_Grammar_nip_Lesson] FOREIGN KEY([lesson_id])
	REFERENCES [dbo].[nip_Lesson] ([lesson_id]) ON DELETE CASCADE
GO