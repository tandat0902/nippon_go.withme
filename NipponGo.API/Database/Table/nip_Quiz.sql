IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_Quiz]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_Quiz]
GO

/*
=========================================================================================================
  Module      : Quiz SQL File (nip_Quiz.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_Quiz] (
	[quiz_id] [uniqueidentifier] NOT NULL DEFAULT (NEWID()),
	[lesson_id] [uniqueidentifier] NULL,
	[title] [nvarchar] (200) NOT NULL,
	[time_limit] [int] DEFAULT (0)
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Quiz] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_Quiz] PRIMARY KEY CLUSTERED ([quiz_id]) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_Quiz] WITH CHECK ADD 
	CONSTRAINT [FK_nip_Quiz_nip_Lesson] FOREIGN KEY([lesson_id])
	REFERENCES [dbo].[nip_Lesson] ([lesson_id])
GO