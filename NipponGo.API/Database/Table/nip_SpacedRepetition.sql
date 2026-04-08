IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_SpacedRepetition]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_SpacedRepetition]
GO

/*
=========================================================================================================
  Module      : SpacedRepetition SQL File (nip_SpacedRepetition.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_SpacedRepetition] (
	[user_id] [uniqueidentifier] NOT NULL,
	[vocab_id] [uniqueidentifier] NOT NULL,
	[interval_days] [int] DEFAULT (1),
	[ease_factor] [float] DEFAULT (2.5),
	[next_review] [datetime] DEFAULT (GETDATE()),
	[repetition_count] [int] DEFAULT (0)
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_SpacedRepetition] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_SpacedRepetition] PRIMARY KEY CLUSTERED ([user_id], [vocab_id]) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_SpacedRepetition] WITH CHECK ADD 
	CONSTRAINT [FK_nip_SpacedRepetition_nip_User] FOREIGN KEY([user_id])
	REFERENCES [dbo].[nip_User] ([user_id])
GO

ALTER TABLE [dbo].[nip_SpacedRepetition] WITH CHECK ADD 
	CONSTRAINT [FK_nip_SpacedRepetition_nip_Vocabulary] FOREIGN KEY([vocab_id])
	REFERENCES [dbo].[nip_Vocabulary] ([vocab_id]) ON DELETE CASCADE
GO