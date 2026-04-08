IF EXISTS (SELECT * FROM dbo.sysobjects WHERE id = object_id(N'[dbo].[nip_UserProfile]') AND OBJECTPROPERTY(id, N'IsUserTable') = 1)
	DROP TABLE [dbo].[nip_UserProfile]
GO

/*
=========================================================================================================
  Module      : UserProfile SQL File (nip_UserProfile.sql)
  *******************************************************************************************************
  Copyright   : Copyright NIP Co.,Ltd. 2026 All Rights Reserved.
=========================================================================================================
*/

CREATE TABLE [dbo].[nip_UserProfile] (
	[user_id] [uniqueidentifier] NOT NULL,
	[full_name] [nvarchar] (100) DEFAULT (N''),
	[avatar_url] [nvarchar] (255) DEFAULT (N''),
	[jlpt_goal] [nvarchar] (5) DEFAULT (N'N5'),
	[bio] [nvarchar] (max) DEFAULT (N''),
	[last_changed] [datetime] DEFAULT (GETDATE())
) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_UserProfile] WITH NOCHECK ADD 
	CONSTRAINT [PK_nip_UserProfile] PRIMARY KEY CLUSTERED ([user_id]) ON [PRIMARY]
GO

ALTER TABLE [dbo].[nip_UserProfile] WITH CHECK ADD 
	CONSTRAINT [FK_nip_UserProfile_nip_User] FOREIGN KEY([user_id])
	REFERENCES [dbo].[nip_User] ([user_id]) ON DELETE CASCADE
GO